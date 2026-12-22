# Account names and newaccount

> **Trust:** `educational-reference`. `src/accountCreate.ts` does not broadcast.

## Name rules

| Rule | Result |
| --- | --- |
| Charset | `a-z`, `1-5`, `.` |
| Length | 1–12 |
| Leading / trailing `.` | Refused |
| `..` | Refused |
| `bob.wam` | Accepted (`isName`) |
| `isPlainName("bob.wam")` | false (no-dot product path) |

## newaccount body

| Rule | Result |
| --- | --- |
| creator ≠ name | Required |
| owner + active | Each needs threshold ≥ 1 and keys that meet it |
| Public key shape | `PUB_K1_` / `PUB_R1_` / `EOS`… |
| RAM + CPU | **Still required** in a real create (`newAccountNeedsRamAndCpu`) |

`newaccount` alone does not buy RAM or stake CPU/NET. Typical companion actions: `buyrambytes`, `delegatebw` (see the RAM and powerup labs).

## What this page will not claim

- Name auction / bid pricing on WAX.
- That every vanity name is free.
- A live account creation.
