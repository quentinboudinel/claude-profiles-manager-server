import { createServer } from "./app.ts";

const server = createServer();
console.log(`listening on ${server.url}`);
