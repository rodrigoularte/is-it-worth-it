import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from "vite";

type ApiHandler = {
  fetch: (request: Request) => Promise<Response>;
};

// Serves the Vercel-style functions in /api during `vite dev`, so the app
// works locally without deploying. Loads .env.local into process.env.
function localApiPlugin(): Plugin {
  let handlerPromise: Promise<ApiHandler> | undefined;

  const getHandler = (server: ViteDevServer) => {
    handlerPromise ??= server
      .ssrLoadModule("/api/generate-insight.ts")
      .then((mod) => mod.default as ApiHandler);
    return handlerPromise;
  };

  return {
    name: "local-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/")) {
          next();
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(chunk as Buffer);
          }

          const headers = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (value === undefined) continue;
            headers.set(key, Array.isArray(value) ? value.join(", ") : value);
          }
          headers.delete("content-length");

          const hasBody = !["GET", "HEAD"].includes(req.method ?? "");
          const request = new Request(`http://localhost${req.url}`, {
            method: req.method,
            headers,
            body: hasBody ? Buffer.concat(chunks) : undefined,
          });

          const handler = await getHandler(server);
          const response = await handler.fetch(request);

          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  process.env.GEMINI_API_KEY ??= env.GEMINI_API_KEY;

  return {
    plugins: [react(), tailwindcss(), localApiPlugin()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
