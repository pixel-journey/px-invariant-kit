import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildNewAccount, looksLikePublicKey, newAccountNeedsRamAndCpu } from "./accountCreate.ts";
import { assertName, hasDot, isName, isPlainName } from "./name.ts";

describe("names and newaccount", () => {
  it("accepts dotted names and builds newaccount", () => {
    assert.equal(isName("alice"), true);
    assert.equal(isName("ab.cd"), true);
    assert.equal(isName(".alice"), false);
    assert.equal(isName("alice."), false);
    assert.equal(isName("a..b"), false);
    assert.equal(isPlainName("alice"), true);
    assert.equal(isPlainName("ab.cd"), false);
    assert.equal(hasDot("ab.cd"), true);
    assert.equal(assertName("bob.wam"), "bob.wam");

    assert.equal(looksLikePublicKey("PUB_K1_11111111111111111111111111111111111111111111"), true);
    assert.equal(looksLikePublicKey("not-a-key"), false);

    const owner = {
      threshold: 1,
      keys: [{ key: "PUB_K1_11111111111111111111111111111111111111111111", weight: 1 }],
      accounts: [],
      waits: [],
    };
    const ok = buildNewAccount({
      creator: "creatoracc",
      name: "newacc",
      owner,
      active: owner,
    });
    assert.equal(ok.ok, true);
    if (ok.ok) assert.equal(ok.action.name, "newaccount");

    assert.equal(
      buildNewAccount({
        creator: "creatoracc",
        name: "creatoracc",
        owner,
        active: owner,
      }).ok,
      false
    );
    assert.equal(newAccountNeedsRamAndCpu(), true);
  });
});
