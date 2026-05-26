import { ed25519 } from "@noble/curves/ed25519";
import { sha512 } from "@noble/hashes/sha2";
import { randomBytes } from "@noble/hashes/utils";
import { bytesToNumberLE, concatBytes } from "./bytes.js";
import { metaFromSeed } from "./keys.js";
const Point = ed25519.ExtendedPoint;
const L = ed25519.CURVE.n;
const VERSION_TAG = new TextEncoder().encode("zksend.v1.stealth");
function modL(n: bigint): bigint { let r = n % L; if (r < 0n) r += L; return r; }
function hash512ModL(input: Uint8Array): bigint { return modL(bytesToNumberLE(sha512(input))); }
export interface SenderDerivation { stealthPub: Uint8Array; ephPub: Uint8Array; }
export function deriveStealthSender(metaPub: Uint8Array): SenderDerivation {
  if (metaPub.length !== 32) throw new Error("meta_pub must be 32 bytes");
  const eph = metaFromSeed(randomBytes(32));
  const metaPt = Point.fromHex(metaPub);
  const sharedBytes = metaPt.multiply(eph.scalar).toRawBytes();
  const tweak = hash512ModL(concatBytes(VERSION_TAG, sharedBytes, eph.pub, metaPub));
  const stealthPt = metaPt.add(Point.BASE.multiply(tweak));
  return { stealthPub: stealthPt.toRawBytes(), ephPub: eph.pub };
}
export interface RecipientRecovery { stealthScalar: bigint; stealthPub: Uint8Array; }
export function recoverStealth(metaScalar: bigint, metaPub: Uint8Array, ephPub: Uint8Array): RecipientRecovery {
  if (ephPub.length !== 32) throw new Error("eph_pub must be 32 bytes");
  if (metaPub.length !== 32) throw new Error("meta_pub must be 32 bytes");
  const ephPt = Point.fromHex(ephPub);
  const sharedBytes = ephPt.multiply(metaScalar).toRawBytes();
  const tweak = hash512ModL(concatBytes(VERSION_TAG, sharedBytes, ephPub, metaPub));
  const stealthScalar = modL(metaScalar + tweak);
  const stealthPub = Point.BASE.multiply(stealthScalar).toRawBytes();
  return { stealthScalar, stealthPub };
}
