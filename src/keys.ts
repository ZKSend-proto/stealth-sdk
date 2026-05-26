import { ed25519 } from "@noble/curves/ed25519";
import { sha512 } from "@noble/hashes/sha2";
import { randomBytes } from "@noble/hashes/utils";
import { bytesToNumberLE } from "./bytes.js";
const Point = ed25519.ExtendedPoint;
const L = ed25519.CURVE.n;
export interface MetaKey { seed: Uint8Array; scalar: bigint; pub: Uint8Array; }
export function generateMetaKey(): MetaKey { return metaFromSeed(randomBytes(32)); }
export function metaFromSeed(seed: Uint8Array): MetaKey {
  if (seed.length !== 32) throw new Error(`metaFromSeed: seed must be 32 bytes`);
  const h = sha512(seed);
  const sb = new Uint8Array(h.slice(0, 32));
  sb[0]! &= 248; sb[31]! &= 127; sb[31]! |= 64;
  const scalar = bytesToNumberLE(sb) % L;
  const pub = Point.BASE.multiply(scalar).toRawBytes();
  return { seed: new Uint8Array(seed), scalar, pub };
}
export function pubFromScalar(scalar: bigint): Uint8Array {
  return Point.BASE.multiply(scalar).toRawBytes();
}
