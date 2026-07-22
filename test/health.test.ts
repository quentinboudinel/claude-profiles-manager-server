import { afterAll, beforeAll, expect, test } from "bun:test";
import pkg from "../package.json" with { type: "json" };
import { createServer } from "../src/app.ts";

let server: ReturnType<typeof createServer>;

beforeAll(() => {
  server = createServer(0); // port 0 → OS-assigned free port
});

afterAll(() => {
  server.stop(true);
});

test("GET /health returns ok status", async () => {
  const res = await fetch(new URL("/health", server.url));
  expect(res.status).toBe(200);
  const body = await res.json();
  expect(body).toMatchObject({ status: "ok", version: pkg.version });
});

test("unknown route returns 404", async () => {
  const res = await fetch(new URL("/nope", server.url));
  expect(res.status).toBe(404);
});
