import { ed25519 } from "@noble/curves/ed25519";
import { sha512 } from "@noble/hashes/sha2";
import { randomBytes } from "@noble/hashes/utils";
import { bytesToNumberLE, concatBytes, numberToBytesLE } from "./bytes.js";
const Point = ed25519.ExtendedPoint;
const L = ed25519.CURVE.n;
function modL(n: bigint): bigint { let r = n % L; if (r < 0n) r += L; return r; }
function hash512ModL(input: Uint8Array): bigint { return modL(bytesToNumberLE(sha512(input))); }
export function signWithScalar(scalar: bigint, pubBytes: Uint8Array, message: Uint8Array): Uint8Array {
  const prefix = randomBytes(32);
  const r = hash512ModL(concatBytes(prefix, pubBytes, message));
  const R = Point.BASE.multiply(r).toRawBytes();
  const k = hash512ModL(concatBytes(R, pubBytes, message));
  const S = modL(r + k * scalar);
  return concatBytes(R, numberToBytesLE(S, 32));
}
export function verify(sig: Uint8Array, message: Uint8Array, pubBytes: Uint8Array): boolean {
  return ed25519.verify(sig, message, pubBytes);
}
