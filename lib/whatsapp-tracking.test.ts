import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  isWhatsAppLink,
  withWebsiteAttribution,
} from "./whatsapp-tracking";

describe("WhatsApp site attribution and link detection", () => {
  it("adds the site source to custom WhatsApp messages", () => {
    assert.equal(
      withWebsiteAttribution("Olá! Quero agendar uma prova."),
      "Olá! Quero agendar uma prova.\n\nVim pelo site da My Dress Floripa."
    );
  });

  it("does not duplicate the site source in messages that already have it", () => {
    assert.equal(
      withWebsiteAttribution("Olá! Vim pelo site da My Dress e quero agendar."),
      "Olá! Vim pelo site da My Dress e quero agendar."
    );
  });

  it("provides an attributed message when a WhatsApp link has no message", () => {
    assert.equal(
      withWebsiteAttribution(),
      "Olá! Vim pelo site da My Dress Floripa e gostaria de falar com a equipe."
    );
  });

  it("detects official WhatsApp links without matching unrelated URLs", () => {
    assert.equal(isWhatsAppLink("https://wa.me/5548998359737"), true);
    assert.equal(isWhatsAppLink("https://api.whatsapp.com/send?phone=1"), true);
    assert.equal(isWhatsAppLink("https://example.com/wa.me"), false);
    assert.equal(isWhatsAppLink("/agendar"), false);
  });
});
