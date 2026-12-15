import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  getBioWhatsappClickPeriod,
  getSaoPauloDayStart,
} from "./bio-whatsapp-click-period";

describe("bio WhatsApp click periods", () => {
  it("includes the 15th in the cycle that began on the previous month's 16th", () => {
    const period = getBioWhatsappClickPeriod(
      new Date("2026-12-15T12:00:00-03:00")
    );

    assert.equal(period.start.toISOString(), "2026-11-16T03:00:00.000Z");
    assert.equal(
      period.endExclusive.toISOString(),
      "2026-12-16T03:00:00.000Z"
    );
  });

  it("starts a new cycle on the 16th", () => {
    const period = getBioWhatsappClickPeriod(
      new Date("2026-12-16T00:00:00-03:00")
    );

    assert.equal(period.start.toISOString(), "2026-12-16T03:00:00.000Z");
    assert.equal(
      period.endExclusive.toISOString(),
      "2026-12-17T03:00:00.000Z"
    );
  });

  it("handles the year boundary when finding the previous cycle", () => {
    const period = getBioWhatsappClickPeriod(
      new Date("2027-01-15T12:00:00-03:00")
    );

    assert.equal(period.start.toISOString(), "2026-12-16T03:00:00.000Z");
    assert.equal(
      period.endExclusive.toISOString(),
      "2027-01-16T03:00:00.000Z"
    );
  });

  it("uses the Florianópolis calendar day for the daily aggregate key", () => {
    const dayStart = getSaoPauloDayStart(
      new Date("2026-12-16T02:30:00Z")
    );

    assert.equal(dayStart.toISOString(), "2026-12-15T03:00:00.000Z");
  });
});
