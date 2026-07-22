import pkg from "../package.json" with { type: "json" };

/**
 * Build (and start) the HTTP server using Bun.serve's native `routes`
 * (no web framework). Pass port 0 in tests to bind an OS-assigned free port.
 *
 * Routes are added here as they are implemented:
 *   Milestone 4: /auth/*, /me, /profiles/*  (tokens auth, push/pull)
 *   Milestone 6: /profiles/:name/shares     (sharing)
 */
export function createServer(port = Number(process.env.PORT ?? 3000)) {
  return Bun.serve({
    port,
    routes: {
      "/health": () => Response.json({ status: "ok", service: pkg.name, version: pkg.version }),
    },
    fetch() {
      return new Response("Not Found", { status: 404 });
    },
  });
}
