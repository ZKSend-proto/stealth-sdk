import { bs58decode, bs58encode } from "./base58.js";
export const MEMO_PREFIX = "nt1:";
export const MEMO_PROGRAM_ID = "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr";
export function encodeMemo(ephPubBytes: Uint8Array): string {
  if (ephPubBytes.length !== 32) throw new Error(`encodeMemo: eph_pub must be 32 bytes`);
  return MEMO_PREFIX + bs58encode(ephPubBytes);
}
export function parseMemo(memoString: unknown): Uint8Array | null {
  if (typeof memoString !== "string") return null;
  if (!memoString.startsWith(MEMO_PREFIX)) return null;
  const body = memoString.slice(MEMO_PREFIX.length).trim();
  try {
    const bytes = bs58decode(body);
    return bytes.length === 32 ? bytes : null;
  } catch { return null; }
}
