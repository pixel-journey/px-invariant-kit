/** Asset quantity. PXJ is locked to precision 8. WAX in this kit is also precision 8. */
export const MAX_AMOUNT = (1n << 62n) - 1n;
const SYMBOL_RE = /^[A-Z]{1,7}$/;

export type Quantity = { amount: bigint; symbol: string; precision: number };

export function assertQuantity(q: Quantity): void {
  if (typeof q.amount !== "bigint" || q.amount < 1n || q.amount > MAX_AMOUNT) throw new Error("bad amount");
  if (typeof q.symbol !== "string" || !SYMBOL_RE.test(q.symbol)) throw new Error("bad symbol");
  if (!Number.isInteger(q.precision) || q.precision < 0 || q.precision > 18) throw new Error("bad precision");
  if (q.symbol === "PXJ" && q.precision !== 8) throw new Error("PXJ precision");
  if (q.symbol === "WAX" && q.precision !== 8) throw new Error("WAX precision");
}

/** Integer units → "1.00000000 WAX". Never use Number for the amount. */
export function formatQuantity(q: Quantity): string {
  assertQuantity(q);
  const scale = 10n ** BigInt(q.precision);
  const whole = q.amount / scale;
  const frac = q.amount % scale;
  if (q.precision === 0) return `${whole.toString()} ${q.symbol}`;
  return `${whole.toString()}.${frac.toString().padStart(q.precision, "0")} ${q.symbol}`;
}

export type ExpectedSymbol = { symbol: string; precision: number };

/**
 * Parse a chain-style quantity string.
 * When expected is set, the fractional digit count must match exactly.
 * "1.0 WAX" fails for precision 8; "1.00000000 WAX" succeeds.
 */
export function parseQuantity(raw: string, expected?: ExpectedSymbol): Quantity {
  if (typeof raw !== "string") throw new Error("quantity must be a string");
  const s = raw.trim();
  if (/[eE]/.test(s)) throw new Error("scientific notation is not a quantity string");
  const m = /^(\d+)(?:\.(\d+))? ([A-Z]{1,7})$/.exec(s);
  if (!m) throw new Error("bad quantity string");
  const whole = m[1]!;
  const frac = m[2] ?? "";
  const symbol = m[3]!;
  if (whole.length > 1 && whole.startsWith("0")) throw new Error("leading zeros on whole part");

  let precision = frac.length;
  if (expected) {
    if (symbol !== expected.symbol) throw new Error("symbol mismatch");
    if (expected.precision < 0 || expected.precision > 18) throw new Error("bad precision");
    if (frac.length !== expected.precision) {
      throw new Error(`expected ${expected.precision} fractional digits, got ${frac.length}`);
    }
    precision = expected.precision;
  }
  if (precision > 18) throw new Error("bad precision");

  const scale = 10n ** BigInt(precision);
  const amount = BigInt(whole) * scale + (frac === "" ? 0n : BigInt(frac));
  const q: Quantity = { amount, symbol, precision };
  if (amount < 1n) throw new Error("bad amount");
  assertQuantity(q);
  return q;
}

/** JS number is not a safe path for token amounts. */
export function refusesNumberAmount(): true {
  return true;
}
