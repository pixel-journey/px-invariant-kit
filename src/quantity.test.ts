import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatQuantity,
  parseQuantity,
  refusesNumberAmount,
} from "./quantity.ts";

describe("quantity strings", () => {
  it("formats and parses exact precision", () => {
    const q = parseQuantity("1.50000000 WAX", { symbol: "WAX", precision: 8 });
    assert.equal(q.amount, 150000000n);
    assert.equal(formatQuantity(q), "1.50000000 WAX");

    assert.throws(() => parseQuantity("1.0 WAX", { symbol: "WAX", precision: 8 }));
    assert.throws(() => parseQuantity("1.50000000 PXJ", { symbol: "WAX", precision: 8 }));
    assert.throws(() => parseQuantity("1.5e8 WAX", { symbol: "WAX", precision: 8 }));
    assert.throws(() => parseQuantity("01.00000000 WAX", { symbol: "WAX", precision: 8 }));

    const pxj = parseQuantity("2.00000000 PXJ", { symbol: "PXJ", precision: 8 });
    assert.equal(formatQuantity(pxj), "2.00000000 PXJ");
    assert.throws(() => parseQuantity("2.0000000 PXJ", { symbol: "PXJ", precision: 8 }));

    assert.equal(refusesNumberAmount(), true);
  });
});
