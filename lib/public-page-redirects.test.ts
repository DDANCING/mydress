import assert from "node:assert/strict";
import { describe, it } from "node:test";

import nextConfig from "../next.config.mjs";

describe("public page redirects", () => {
  it("keeps shopping routes reachable and redirects disabled customer account pages", async () => {
    if (!nextConfig.redirects) {
      throw new Error("Next config must define redirects for public-page routing");
    }

    const redirects = await nextConfig.redirects();
    const redirectBySource = new Map(redirects.map(({ source, destination }) => [source, destination]));

    for (const route of ["/products", "/product/:id", "/cart", "/order/:path*"]) {
      assert.equal(redirectBySource.has(route), false, `${route} should remain reachable`);
    }

    assert.equal(redirectBySource.get("/wishlist"), "/");
    assert.equal(redirectBySource.get("/profile/:path*"), "/");
  });
});
