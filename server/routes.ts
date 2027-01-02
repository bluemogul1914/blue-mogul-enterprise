import type { Express } from "express";
import type { Server } from "http";
import { timingSafeEqual } from "crypto";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertBlogPostSchema, type InsertMessage } from "@shared/schema";
import { createPortalLead, portalCrmConfigured } from "./portal-crm";

/**
 * Record one enquiry as a lead in Portal CRM.
 *
 * Order matters: the portal is the system of record, so try it directly first
 * (this server holds the Cloudflare Access service token). If that fails or the
 * credentials are absent, fall back to the chat gateway, which writes the same
 * lead. Either way the outcome is logged — a lead that never landed is the one
 * failure nobody notices until a customer chases it.
 */
async function recordLead(
  input: InsertMessage
): Promise<{ ok: boolean; via: string; detail: string }> {
  const notes = `[${input.service ?? "unspecified"}] ${input.message}`;

  if (portalCrmConfigured()) {
    const direct = await createPortalLead({
      name: input.name,
      email: input.email,
      notes,
      serviceInterest: input.service ?? undefined,
      source: "contact_form",
      geography: /\bhouston\b/i.test(notes) ? "Houston" : undefined,
    });
    if (direct.ok) {
      console.log(`contact form: Portal CRM lead created (${direct.detail})`);
      return { ok: true, via: "portal", detail: direct.detail };
    }
    console.error(`contact form: Portal CRM rejected the lead — ${direct.detail}`);
  } else {
    console.error(
      "contact form: CF_ACCESS_MCP_CLIENT_ID/SECRET not set; falling back to the gateway for CRM intake"
    );
  }

  const gatewayUrl = process.env.HERMES_GATEWAY_URL;
  if (!gatewayUrl) {
    console.error("contact form: no CRM path available (no portal creds, no HERMES_GATEWAY_URL)");
    return { ok: false, via: "none", detail: "CRM not configured" };
  }

  try {
    const gatewaySecret = process.env.HERMES_GATEWAY_SECRET;
    const res = await fetch(`${gatewayUrl}/lead`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(gatewaySecret ? { "X-Gateway-Secret": gatewaySecret } : {}),
      },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        message: notes,
        service: input.service,
        source: "contact_form",
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error(`contact form: gateway CRM intake failed — HTTP ${res.status}`);
      return { ok: false, via: "gateway", detail: `HTTP ${res.status}` };
    }
    console.log("contact form: Portal CRM lead created via gateway");
    return { ok: true, via: "gateway", detail: "lead created" };
  } catch (crmError) {
    const detail = crmError instanceof Error ? crmError.message : String(crmError);
    console.error(`contact form: gateway CRM intake threw — ${detail}`);
    return { ok: false, via: "gateway", detail };
  }
}

/**
 * Blog writes are owner actions. Returns true when the request carries the
 * configured token; otherwise answers and returns false. Fails closed when
 * BLOG_ADMIN_TOKEN is unset rather than silently allowing writes.
 */
function requireBlogAuth(req: any, res: any): boolean {
  const expected = process.env.BLOG_ADMIN_TOKEN;
  if (!expected) {
    console.error("blog write: BLOG_ADMIN_TOKEN is not set; refusing");
    res.status(503).json({ message: "Blog publishing is not configured" });
    return false;
  }
  const provided = req.header("x-blog-token") ?? "";
  if (
    provided.length !== expected.length ||
    !timingSafeEqual(Buffer.from(provided), Buffer.from(expected))
  ) {
    res.status(401).json({ message: "Unauthorized" });
    return false;
  }
  return true;
}

/**
 * Express 4 does not catch rejections from async handlers. Re-throwing from one
 * did not produce a 500 — it killed the process, so a single malformed request
 * took the site down. Handlers now answer 500 and log instead.
 */
function handleRouteError(res: any, err: unknown, context: string) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`${context} failed: ${message}`);
  if (!res.headersSent) {
    res.status(500).json({ message: "Internal server error" });
  }
}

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

      // The enquiry is only a lead once Portal CRM has it. The portal is the
      // system of record (crm_leads on portal.bluemogul.us); the local table is
      // just the website's own copy. Direct first, gateway as fallback.
      const crm = await recordLead(input);

      res.status(201).json({ ...message, crm });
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

  app.delete("/api/messages/:id", async (req, res) => {
    if (!requireBlogAuth(req, res)) return;

    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid message ID" });
    }
    try {
      const deleted = await storage.deleteMessage(id);
      if (!deleted) {
        return res.status(404).json({ message: "Message not found" });
      }
      res.json({ message: "Message deleted", id });
    } catch (err) {
      return handleRouteError(res, err, "message delete");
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
    if (!requireBlogAuth(req, res)) return;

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
      return handleRouteError(res, err, "blog create");
    }
  });

  app.patch(api.blog.update.path, async (req, res) => {
    if (!requireBlogAuth(req, res)) return;

    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog post ID" });
    }
    try {
      const partialSchema = insertBlogPostSchema.partial();
      const input = partialSchema.parse(req.body) as Record<string, unknown>;

      // An empty patch used to reach the database, which has nothing to update
      // and throws — and that throw was unhandled, so the process died and the
      // site went down. Reject it before it gets that far.
      if (Object.keys(input).length === 0) {
        return res.status(400).json({ message: "No fields to update" });
      }

      // Publishing a draft stamps the moment it actually went live; the column
      // default only covers posts created already-published.
      if (input.published === true) {
        input.publishedAt = new Date();
      }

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
      return handleRouteError(res, err, "blog update");
    }
  });

  app.delete(api.blog.delete.path, async (req, res) => {
    if (!requireBlogAuth(req, res)) return;

    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog post ID" });
    }
    try {
      const deleted = await storage.deleteBlogPost(id);
      if (!deleted) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json({ message: "Blog post deleted" });
    } catch (err) {
      return handleRouteError(res, err, "blog delete");
    }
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
