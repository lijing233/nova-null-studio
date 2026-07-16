import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the NOVA/NULL studio experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="zh-CN"/i);
  assert.match(html, /<title>NOVA\/NULL Studio/);
  assert.match(html, /让技术拥有可以被感知的性格/);
  assert.match(html, /预约一次创意碰撞/);
  assert.match(html, /Astra Intelligence/);
  assert.match(html, /Kinetic Matter/);
  assert.match(html, /Synthetic Field/);
  assert.doesNotMatch(
    html,
    /codex-preview|react-loading-skeleton|Codex is working/i,
  );
});
