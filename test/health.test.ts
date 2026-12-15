import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { parseProbes, probe } from "../src/health.ts";

describe("parseProbes", () => {
  it("handles undefined and empty string", () => {
    assert.deepEqual(parseProbes(undefined), []);
    assert.deepEqual(parseProbes(""), []);
    assert.deepEqual(parseProbes("   "), []);
  });

  it("parses valid entries, trims spaces, preserves '=' in url, filters invalid", () => {
    const raw = " api = http://127.0.0.1/health?a=1&b=2 , invalid , =http://no-name , no-url= , db=http://127.0.0.1:5432 ";
    assert.deepEqual(parseProbes(raw), [
      { name: "api", url: "http://127.0.0.1/health?a=1&b=2" },
      { name: "db", url: "http://127.0.0.1:5432" },
    ]);
  });
});

describe("probe", () => {
  let server: http.Server;
  let baseUrl: string;

  before(async () => {
    server = http.createServer((req, res) => {
      if (req.url === "/200") {
        res.writeHead(200);
        res.end("ok");
      } else {
        res.writeHead(503);
        res.end("unavailable");
      }
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve())));
  });

  it("ok=true with status when status < 500", async () => {
    const res = await probe({ name: "ok-svc", url: `${baseUrl}/200` });
    assert.equal(res.ok, true);
    assert.equal(res.status, 200);
  });

  it("ok=false with status when status >= 500", async () => {
    const res = await probe({ name: "err-svc", url: `${baseUrl}/503` });
    assert.equal(res.ok, false);
    assert.equal(res.status, 503);
  });

  it("ok=false with error on connection failure", async () => {
    const closed = http.createServer();
    await new Promise<void>((resolve) => closed.listen(0, "127.0.0.1", resolve));
    const { port } = closed.address() as AddressInfo;
    await new Promise<void>((resolve) => closed.close(() => resolve()));
    const res = await probe({ name: "down-svc", url: `http://127.0.0.1:${port}` }, 1000);
    assert.equal(res.ok, false);
    assert.ok(res.error);
  });
});
