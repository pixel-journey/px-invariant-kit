/**
 * Educational eosio::newaccount shape.
 * Does not bid on names, does not buy RAM, does not broadcast.
 *
 * Real account creation on WAX often needs buyrambytes + delegatebw
 * in the same transaction. This file only validates the newaccount body.
 */

import { assertName, isName } from "./name.ts";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export type KeyWeight = { key: string; weight: number };

export type Authority = {
  threshold: number;
  keys: KeyWeight[];
  accounts: unknown[];
  waits: unknown[];
};

/** Very loose public-key shape: starts with PUB_K1_ / PUB_R1_ / EOS. */
export function looksLikePublicKey(key: string): boolean {
  if (typeof key !== "string" || key.length < 20) return false;
  return /^(PUB_K1_|PUB_R1_|EOS)[1-9A-HJ-NP-Za-km-z]+$/.test(key);
}

export function assertAuthority(label: string, auth: Authority): void {
  if (!Number.isInteger(auth.threshold) || auth.threshold < 1) {
    throw new Error(`${label} threshold must be a positive integer`);
  }
  if (!Array.isArray(auth.keys) || auth.keys.length < 1) {
    throw new Error(`${label} needs at least one key`);
  }
  let weightSum = 0;
  for (const row of auth.keys) {
    if (!looksLikePublicKey(row.key)) throw new Error(`${label} has a bad public key`);
    if (!Number.isInteger(row.weight) || row.weight < 1) {
      throw new Error(`${label} key weight must be a positive integer`);
    }
    weightSum += row.weight;
  }
  if (weightSum < auth.threshold) {
    throw new Error(`${label} key weights do not meet threshold`);
  }
}

export function buildNewAccount(input: {
  creator: string;
  name: string;
  owner: Authority;
  active: Authority;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  try {
    assertName(input.creator);
    assertName(input.name);
    if (input.creator === input.name) throw new Error("creator and new name must differ");
    assertAuthority("owner", input.owner);
    assertAuthority("active", input.active);
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : "bad newaccount" };
  }
  return {
    ok: true,
    action: {
      account: "eosio",
      name: "newaccount",
      authorization: [{ actor: input.creator, permission: input.permission ?? "active" }],
      data: {
        creator: input.creator,
        name: input.name,
        owner: input.owner,
        active: input.active,
      },
    },
  };
}

/**
 * newaccount alone does not fund RAM or CPU. A complete create usually also
 * includes buyrambytes and delegatebw. This flag is documentation in code.
 */
export function newAccountNeedsRamAndCpu(): true {
  return true;
}

export function isCreatableName(name: string): boolean {
  return isName(name);
}
