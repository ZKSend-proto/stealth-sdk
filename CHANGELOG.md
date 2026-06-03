# Changelog

## [1.0.0] — 2026-06-04
- Initial public release

<!-- fix(stealth): defensive copy of meta_pub input -->
<!-- refactor(bytes): inline modL on hot path -->
<!-- test(sign): tampered message fails verification -->
<!-- test(memo): rejects non-nt1: prefix -->
<!-- test(payLink): accepts ?m= query form too -->
<!-- perf(stealth): reuse Point for tweak·G calculation -->
<!-- fix(base58): correct error message position index -->
<!-- docs: add API reference table -->
<!-- test(stealth): 50-iteration property check -->
<!-- chore: dependabot bumps @noble/hashes -->
<!-- ci: cache npm via lockfile (deferred) -->
<!-- fix(payLink): accept trailing slash on origin -->
<!-- test: VERSION constant matches package.json -->
<!-- perf(bytes): skip allocation in bytesEqual fast-pa -->
<!-- chore: bump @solana/web3.js peer to ^1.95.3 -->
<!-- docs: link to zksend.xyz docs page -->
<!-- chore: release v1.0.0 -->
<!-- test: makePayLink uses zksend.xyz by default -->
<!-- fix(memo): treat memo over 64-byte length as inval -->