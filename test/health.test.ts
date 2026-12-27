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
    let flakyHits = 0;
    server = http.createServer((req, res) => {
      if (req.url === "/flaky") {
        flakyHits++;
        res.writeHead(flakyHits === 1 ? 503 : 200);
        res.end(flakyHits === 1 ? "unavailable" : "ok");
      } else if (req.url === "/404") {
        res.writeHead(404);
        res.end("not found");
      } else if (req.url === "/200") {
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
    const res = await probe({ name: "err-svc", url: `${baseUrl}/503` }, { retries: 2, backoffMs: 1 });
    assert.equal(res.ok, false);
    assert.equal(res.status, 503);
  });

  it("retries transient 5xx with backoff and recovers", async () => {
    const res = await probe({ name: "flaky-svc", url: `${baseUrl}/flaky` }, { retries: 2, backoffMs: 1 });
    assert.equal(res.ok, true);
    assert.equal(res.status, 200);
    assert.equal(res.attempts, 2);
  });

  it("does not retry definitive 4xx", async () => {
    const res = await probe({ name: "nf-svc", url: `${baseUrl}/404` }, { retries: 2, backoffMs: 1 });
    assert.equal(res.ok, true);
    assert.equal(res.status, 404);
    assert.equal(res.attempts, 1);
  });

  it("caps excessive retries so a bad env value cannot hang the checker", async () => {
    const res = await probe({ name: "err-svc", url: `${baseUrl}/503` }, { retries: 100, backoffMs: 1 });
    assert.equal(res.ok, false);
    assert.equal(res.attempts, 6);
  });

  it("normalizes negative/NaN options instead of skipping the probe", async () => {
    const bad = await probe({ name: "err-svc", url: `${baseUrl}/503` }, { retries: -1, backoffMs: -5 });
    assert.equal(bad.attempts, 1);
    assert.equal(bad.status, 503);
    const ok = await probe({ name: "ok-svc", url: `${baseUrl}/200` }, { timeoutMs: Number.NaN, retries: Number.NaN });
    assert.equal(ok.ok, true);
    assert.equal(ok.attempts, 1);
  });

  it("ok=false with error on connection failure", async () => {
    const closed = http.createServer();
    await new Promise<void>((resolve) => closed.listen(0, "127.0.0.1", resolve));
    const { port } = closed.address() as AddressInfo;
    await new Promise<void>((resolve) => closed.close(() => resolve()));
    const res = await probe({ name: "down-svc", url: `http://127.0.0.1:${port}` }, { timeoutMs: 1000, retries: 1, backoffMs: 1 });
    assert.equal(res.ok, false);
    assert.ok(res.error);
  });
});
