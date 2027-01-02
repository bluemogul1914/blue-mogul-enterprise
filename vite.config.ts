import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

export default defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
    // Dev preview has no backend of its own. Proxy the API routes the UI needs
    // so the preview behaves like production: the blog reads, plus the contact
    // form and chat. Everything else stays local.
    // Note: submissions from the preview write real rows to production.
    proxy: {
      "/api/blog": {
        target: "https://bluemogul.us",
        changeOrigin: true,
        secure: true,
      },
      "/api/messages": {
        target: "https://bluemogul.us",
        changeOrigin: true,
        secure: true,
      },
      "/api/chat": {
        target: "https://bluemogul.us",
        changeOrigin: true,
        secure: true,
        timeout: 120000,
      },
    },
  },
});
