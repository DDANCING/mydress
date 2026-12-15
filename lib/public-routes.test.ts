import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isPublicRoute } from "../routes";

describe("public routes", () => {
  it("allows anonymous bio WhatsApp click tracking", () => {
    assert.equal(isPublicRoute("/api/bio/whatsapp-click"), true);
  });
});
