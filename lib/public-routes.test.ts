import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isPublicRoute } from "../routes";

describe("public routes", () => {
  it("allows anonymous bio WhatsApp click tracking", () => {
    assert.equal(isPublicRoute("/api/bio/whatsapp-click"), true);
  });

  it("allows anonymous order creation and checkout APIs", () => {
    assert.equal(isPublicRoute("/api/store/orders"), true);
    assert.equal(isPublicRoute("/api/checkout"), true);
  });
});
