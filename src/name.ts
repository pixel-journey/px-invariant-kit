/**
 * Antelope account names: 1–12 chars from a-z, 1-5, and `.`.
 * Must not start or end with `.`, and must not contain `..`.
 *
 * `assertName` / `isName` accept the full charset (including dots).
 * Product code that wants "no premium dots" can use `isPlainName`.
 */
export const MAX_NAME_LEN = 12;

/** Full Antelope name including optional dots. */
const ANTELOPE_NAME_RE = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

/** No dots — common for contract-created sub-accounts. */
const PLAIN_NAME_RE = /^[a-z1-5]{1,12}$/;

export function isName(name: unknown): name is string {
  return typeof name === "string" && ANTELOPE_NAME_RE.test(name);
}

export function isPlainName(name: unknown): name is string {
  return typeof name === "string" && PLAIN_NAME_RE.test(name);
}

export function assertName(name: string): string {
  if (!isName(name)) throw new Error("bad name");
  return name;
}

export function assertPlainName(name: string): string {
  if (!isPlainName(name)) throw new Error("bad plain name");
  return name;
}

/** Names that contain a `.` are often treated as premium / vanity on WAX. */
export function hasDot(name: string): boolean {
  return isName(name) && name.includes(".");
}
