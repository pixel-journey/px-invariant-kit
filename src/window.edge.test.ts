import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyBps } from "./bps.ts";
import { assertInside, openWindow } from "./window.ts";

describe("the end of a window is already expired", () => {
  it("keeps 141 and refuses 142", () => {
    const window = openWindow(100n, 142n);
    assertInside(window, 100n);
    assertInside(window, 141n);
    assert.throws(() => assertInside(window, 99n), /too early/);
    assert.throws(() => assertInside(window, 142n), /expired/);
    openWindow(0n, 31_536_000n);
    assert.throws(() => openWindow(0n, 31_536_001n), /span too long/);
  });

  it("floors a 5000 bps fee of 1, 2, and 3", () => {
    assert.equal(applyBps(1n, 5000), 0n);
    assert.equal(applyBps(2n, 5000), 1n);
    assert.equal(applyBps(3n, 5000), 1n);
    assert.equal(applyBps(1n, 10000), 1n);
  });
});
