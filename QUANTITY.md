# Quantity strings

> **Trust:** `educational-reference`. `src/quantity.ts` does not broadcast.

Antelope asset strings look like `1.00000000 WAX`. The fractional digit count **is** the precision. UI code that formats with `Number` or trims trailing zeros will pack a string the contract rejects.

In this kit, **PXJ** and **WAX** are precision **8**.

## Locked scene

| Input | Result |
| --- | --- |
| `1.50000000 WAX` | amount `150000000n`, formats back the same |
| `1.0 WAX` with expected precision 8 | Refused — need eight fractional digits |
| `1.50000000 PXJ` expected as WAX | Symbol mismatch |
| `1.5e8 WAX` | Scientific notation refused |
| `01.00000000 WAX` | Leading zeros on the whole part refused |
| `2.0000000 PXJ` (7 fraction digits) | Refused |
| `Number` as the amount path | `refusesNumberAmount()` is true |

Integer units in memory. String only at the ABI boundary.

## Why this matters on WAX

- `eosio.token::transfer` quantity must match the token's precision.
- AtomicMarket `assertsale` / deposit transfer use the same rule for WAX.
- Trimming `1.50000000` to `1.5` is a display choice, not a packable quantity.

## What this page will not claim

- A live balance.
- That every token on WAX is precision 8 — only PXJ and WAX are locked here.
- That `amount < 1` is supported; this kit still requires a positive amount for `assertQuantity`.
