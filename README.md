# Shared contract gates and composition flows

> **Domain:** reusable Antelope/WAX invariants  
> **Sources:** [SOURCES.md](SOURCES.md)  
> **Vault:** the private index `px-contract-examples-vault` (private; not this public course) is not the course. This repository is.

One kit for small checks that must not be solo repos, plus **worked flows** that compose them the way a real action does — including **gate order** (cooldown before nonce).

A window from `100` to `142` still includes `141` and already excludes `142`. A `5000` bps fee on stakes of `2` and `3` is `1` in both cases. A stake of `1` pays `0`. [END-IS-OUT.md](END-IS-OUT.md).

**Code under test:** `npm test`. Not wasm. Auth is string equality only. **PXJ and WAX precision is always 8.** Quantity strings need the exact fractional digit count — [QUANTITY.md](QUANTITY.md). Names may include dots under Antelope rules — [ACCOUNT-CREATE.md](ACCOUNT-CREATE.md).

## Learning materials

| Doc | Role |
| --- | --- |
| [MODULES.md](MODULES.md) | Every gate, one table |
| [QUANTITY.md](QUANTITY.md) | Parse/format, no `Number` amounts |
| [ACCOUNT-CREATE.md](ACCOUNT-CREATE.md) | Name charset, `newaccount` shape |
| [EDUCATION.md](EDUCATION.md) | Why composition matters |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Exact claim / drop / sequenced numbers |
| [TIPS.md](TIPS.md) | Where new gates land |
| [MAP.md](MAP.md) | Frozen micro-repos (do not extend) |
| [SECURITY.md](SECURITY.md) | Limits of string auth |
| [SOURCES.md](SOURCES.md) | Official anchors |

## Modules (`src/`)

name (dots allowed) · accountCreate · auth · math · quantity (**PXJ@8** / **WAX@8** parse+format) · range · hex · latch · cooldown · nonce · allowlist · window · seen · batch · counter · bps · version

## Flows (`flows/`)

| Flow | Lesson |
| --- | --- |
| `claim` | name + auth + PXJ@8 + latch + cooldown + safe add |
| `gated-drop` | allowlist + window + batch + seen + cap + bps + config version |
| `sequenced-action` | cooldown checked **before** nonce consume |

```bash
npm test
```

MIT — Pixel Journey
