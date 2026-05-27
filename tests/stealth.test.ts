import { describe, it, expect } from "vitest";
import { generateMetaKey, deriveStealthSender, recoverStealth, signWithScalar, verify, bytesEqual, makePayLink, parsePayLink, encodeMemo, parseMemo } from "../src/index.js";

describe("stealth round-trip", () => {
  it("recipient recovers the sender-derived pub", () => {
    for (let i = 0; i < 20; i++) {
      const meta = generateMetaKey();
      const { stealthPub, ephPub } = deriveStealthSender(meta.pub);
      const rec = recoverStealth(meta.scalar, meta.pub, ephPub);
      expect(bytesEqual(stealthPub, rec.stealthPub)).toBe(true);
    }
  });
  it("isolation: different recipient cannot recover", () => {
    const a = generateMetaKey(), b = generateMetaKey();
    const { stealthPub, ephPub } = deriveStealthSender(a.pub);
    const wrong = recoverStealth(b.scalar, a.pub, ephPub);
    expect(bytesEqual(wrong.stealthPub, stealthPub)).toBe(false);
  });
});

describe("sign", () => {
  it("verifies", () => {
    const meta = generateMetaKey();
    const { ephPub } = deriveStealthSender(meta.pub);
    const rec = recoverStealth(meta.scalar, meta.pub, ephPub);
    const msg = new TextEncoder().encode("hello");
    const sig = signWithScalar(rec.stealthScalar, rec.stealthPub, msg);
    expect(verify(sig, msg, rec.stealthPub)).toBe(true);
  });
});

describe("memo + payLink", () => {
  it("memo round-trip", () => {
    const meta = generateMetaKey();
    const { ephPub } = deriveStealthSender(meta.pub);
    const memo = encodeMemo(ephPub);
    expect(bytesEqual(parseMemo(memo)!, ephPub)).toBe(true);
  });
  it("payLink round-trip", () => {
    const meta = generateMetaKey();
    const link = makePayLink(meta.pub);
    expect(bytesEqual(parsePayLink(link)!, meta.pub)).toBe(true);
  });
});
