import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { config } from "../proxy";

describe("proxy matcher", () => {
  it("limits page-session checks to staff pages while retaining auth and API protection", () => {
    assert.deepEqual(config.matcher, [
      "/dashboard/:path*",
      "/newstore",
      "/api/:path*",
      "/trpc/:path*",
      "/auth/:path*",
    ]);
  });
});
