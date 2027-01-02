import type { Express } from "express";
import type { Server } from "http";
import { timingSafeEqual } from "crypto";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertBlogPostSchema } from "@shared/schema";

// Strict rate limiter for chat endpoint
const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each visitor to 10 chat requests per minute
  statusCode: 429,
  message: "Too many chat requests, please slow down.",
  // Cloudflare always sets CF-Connecting-IP and it survives to the origin, whereas
  // X-Forwarded-For is rewritten by Traefik to the proxy's own address — so keying on
  // req.ip would put every visitor on the site into one bucket.
  keyGenerator: (req) => {
    const cf = req.headers["cf-connecting-ip"];
    const ip = Array.isArray(cf) ? cf[0] : cf;
    return ip || req.ip || "unknown";
  },
  validate: { xForwardedForHeader: false, keyGeneratorIpFallback: false },
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      
      const message = await storage.createMessage(input);
      
      try {
        // Leads go to the Blue Mogul Suite CRM via the gateway (which holds the portal
        // credentials). HubSpot is no longer used.
        const gatewayUrl = process.env.HERMES_GATEWAY_URL;
        if (gatewayUrl) {
          const gatewaySecret = process.env.HERMES_GATEWAY_SECRET;
          await fetch(`${gatewayUrl}/lead`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(gatewaySecret ? { "X-Gateway-Secret": gatewaySecret } : {}),
            },
            body: JSON.stringify({
              name: input.name,
              email: input.email,
              message: `[${input.service}] ${input.message}`,
              service: input.service,
              source: "contact_form",
            }),
          });
        } else {
          console.error('HERMES_GATEWAY_URL is not set; contact form lead not recorded');
        }
      } catch (crmError) {
        console.error('CRM submission error:', crmError);
      }
      
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.blog.list.path, async (_req, res) => {
    const posts = await storage.getBlogPosts();
    res.json(posts);
  });

  app.get(api.blog.getBySlug.path, async (req, res) => {
    const post = await storage.getBlogPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    // An unpublished post is a draft. Listing filtered them out but this route
    // served them to anyone who knew or guessed the slug, so drafts were
    // readable on the public site. Owners can still preview with the token.
    if (!post.published) {
      const expected = process.env.BLOG_ADMIN_TOKEN;
      const provided = req.header("x-blog-token") ?? "";
      const allowed =
        Boolean(expected) &&
        provided.length === expected!.length &&
        timingSafeEqual(Buffer.from(provided), Buffer.from(expected!));
      if (!allowed) {
        return res.status(404).json({ message: "Blog post not found" });
      }
    }
    res.json(post);
  });

  app.post(api.blog.create.path, async (req, res) => {
    // Publishing is an owner action. Without this gate the endpoint was open:
    // an unauthenticated POST reached validation, so anyone who guessed the
    // shape could publish to the live blog. Fails closed when the token is
    // unset rather than silently allowing writes.
    const expected = process.env.BLOG_ADMIN_TOKEN;
    if (!expected) {
      console.error("blog create: BLOG_ADMIN_TOKEN is not set; refusing to publish");
      return res.status(503).json({ message: "Blog publishing is not configured" });
    }
    const provided = req.header("x-blog-token") ?? "";
    if (provided.length !== expected.length || !timingSafeEqual(Buffer.from(provided), Buffer.from(expected))) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    try {
      const input = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(input);
      res.status(201).json(post);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      if (err?.code === '23505') {
        return res.status(409).json({ message: "A blog post with this slug already exists" });
      }
      throw err;
    }
  });

  app.patch("/api/blog/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog post ID" });
    }
    try {
      const partialSchema = insertBlogPostSchema.partial();
      const input = partialSchema.parse(req.body);
      const updated = await storage.updateBlogPost(id, input);
      if (!updated) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete("/api/blog/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog post ID" });
    }
    const deleted = await storage.deleteBlogPost(id);
    if (!deleted) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    res.json({ message: "Blog post deleted" });
  });

  app.post("/api/chat", chatLimiter, async (req, res) => {
    const { message, sessionId } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ message: "Message is required" });
    }

    const hermesUrl = process.env.HERMES_GATEWAY_URL;
    if (!hermesUrl) {
      console.error("[Chat] HERMES_GATEWAY_URL is not set");
      return res.status(500).json({ message: "Chat service is not configured" });
    }

    const payload = {
      message,
      // "support" or "sales" — chosen by the widget's buttons, mapped to an agent by the gateway.
      mode: req.body?.mode === "sales" ? "sales" : "support",
      sessionId: sessionId || "chat-widget",
    };

    console.log("[Chat] Sending request to Hermes:", JSON.stringify(payload));

    try {
      const gatewaySecret = process.env.HERMES_GATEWAY_SECRET;
      const response = await fetch(`${hermesUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(gatewaySecret ? { "X-Gateway-Secret": gatewaySecret } : {}),
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      console.log(`[Chat] Hermes response status: ${response.status}`);
      console.log(`[Chat] Hermes response body: ${rawText}`);

      let data: any;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = {};
      }

      if (!response.ok) {
        const errorMsg = data?.error || data?.message || `Chat service error: ${response.status} ${response.statusText}`;
        console.error(`[Chat] Hermes error: ${errorMsg}`);
        return res.status(response.status).json({ message: errorMsg });
      }

      const reply = data.textResponse || data.text || data.message || "No response received";
      // The CRM handoff happens in the gateway: it holds the transcript and the portal
      // credentials, and reports back whether a lead was created (data.handoff).
      res.json({ reply, handoff: Boolean(data.handoff) });
    } catch (err: any) {
      console.error("[Chat] Fetch error:", err);
      res.status(500).json({ message: "Failed to reach chat service", error: err.message });
    }
  });

  return httpServer;
}
