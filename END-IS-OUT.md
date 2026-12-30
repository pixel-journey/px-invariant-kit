# The end of a window is already expired

A window is `[start, end)`. The end second is not inside it.

| Now | Window `100` to `142` |
| --- | --- |
| `99` | too early |
| `100` | inside |
| `141` | inside |
| `142` | expired |

The longest span is `31536000` seconds. `31536001` is refused.

A `5000` bps fee floors. A stake of `1` pays `0`. Stakes of `2` and `3` both pay `1`. A stake of `1` at `10000` bps pays `1`.

This file does not send an action.
