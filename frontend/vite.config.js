import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Build guard: a production bundle must never silently ship the
 * http://127.0.0.1:8000 development fallback baked in as its API base URL.
 *
 * `vite build` fails unless VITE_API_BASE_URL is defined (Vercel provides it)
 * or VITE_ALLOW_LOCAL_API=1 is set deliberately (local `npm run build:local`).
 */
function apiEnvGuard() {
  return {
    name: "qpf-api-env-guard",
    apply: "build",
    configResolved(config) {
      const apiUrl = config.env.VITE_API_BASE_URL;
      const allowLocal = config.env.VITE_ALLOW_LOCAL_API;

      if (apiUrl && /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(apiUrl)) {
        throw new Error(
          "[qpf-api-env-guard] VITE_API_BASE_URL points at localhost/127.0.0.1. " +
            "Set it to the deployed backend URL for production builds.",
        );
      }

      if (!apiUrl && !allowLocal) {
        throw new Error(
          "[qpf-api-env-guard] Production build requested without VITE_API_BASE_URL. " +
            "The bundle would fall back to http://127.0.0.1:8000 and every simulation " +
            "request would fail in production. Set VITE_API_BASE_URL (for example " +
            "https://quantum-protein-folding-api.onrender.com) or run " +
            "`npm run build:local` to build intentionally against the local backend.",
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiEnvGuard()],
  server: {
    port: 5173,
    host: "127.0.0.1",
  },
  preview: {
    port: 5173,
    host: "127.0.0.1",
  },
  build: {
    chunkSizeWarningLimit: 1600,
  },
});
