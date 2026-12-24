import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { checkoutBuyerSchema } from "./checkout";

describe("guest checkout buyer data", () => {
  it("requires and normalizes a contact email", () => {
    const buyer = {
      fullName: "Maria da Silva",
      email: "  Maria@Example.com ",
      phone: "(48) 99999-9999",
      document: "529.982.247-25",
      cep: "88000-000",
      address: "Rua das Flores",
      number: "10",
      complement: "",
      neighborhood: "Centro",
      city: "Florianópolis",
      state: "sc",
    };

    const parsed = checkoutBuyerSchema.safeParse(buyer);
    assert.equal(parsed.success, true);
    if (parsed.success) assert.equal(parsed.data.email, "maria@example.com");
    assert.equal(checkoutBuyerSchema.safeParse({ ...buyer, email: "invalid" }).success, false);
    assert.equal(checkoutBuyerSchema.safeParse({ ...buyer, fullName: "M".repeat(121) }).success, false);
  });
});
