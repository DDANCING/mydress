import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createGuestOrderAccessToken, verifyGuestOrderAccessToken } from "./guest-order-access";

describe("guest order access", () => {
  it("binds access tokens to the order and signing secret", () => {
    const token = createGuestOrderAccessToken("order-123", "test-secret");

    assert.equal(verifyGuestOrderAccessToken("order-123", token, "test-secret"), true);
    assert.equal(verifyGuestOrderAccessToken("order-456", token, "test-secret"), false);
    assert.equal(verifyGuestOrderAccessToken("order-123", token, "other-secret"), false);
  });

  it("rejects malformed tokens", () => {
    assert.equal(verifyGuestOrderAccessToken("order-123", "invalid", "test-secret"), false);
  });

  it("rejects expired access tokens", () => {
    const expiresAt = 1_000_000_000_000;
    const token = createGuestOrderAccessToken("order-123", "test-secret", expiresAt);

    assert.equal(verifyGuestOrderAccessToken("order-123", token, "test-secret", expiresAt - 1), true);
    assert.equal(verifyGuestOrderAccessToken("order-123", token, "test-secret", expiresAt), false);
  });
});
