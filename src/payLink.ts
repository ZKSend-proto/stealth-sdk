import { bs58decode, bs58encode } from "./base58.js";
const DEFAULT_ORIGIN = "https://zksend.xyz";
export function makePayLink(metaPubBytes: Uint8Array, origin: string = DEFAULT_ORIGIN): string {
  if (metaPubBytes.length !== 32) throw new Error(`makePayLink: meta_pub must be 32 bytes`);
  return `${origin.replace(/\/+$/, "")}/pay#m=${bs58encode(metaPubBytes)}`;
}
export function parsePayLink(url: string): Uint8Array | null {
  let parsed: URL;
  try { parsed = new URL(url); } catch { return null; }
  const fragMatch = parsed.hash.match(/(?:^#|&)m=([1-9A-HJ-NP-Za-km-z]+)/);
  const queryMatch = parsed.searchParams.get("m");
  const encoded = fragMatch?.[1] ?? queryMatch;
  if (!encoded) return null;
  try { const bytes = bs58decode(encoded); return bytes.length === 32 ? bytes : null; }
  catch { return null; }
}
