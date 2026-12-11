# Audit PoCs

These scripts reproduce the findings in `docs/audit/AUDIT_2026-11-03.md` locally.
They do not contact vendor servers or production worker endpoints.

Run from any directory with Node.js 18+:

```bash
node docs/audit/poc/zip-bomb.js
node docs/audit/poc/forged-entitlement.js
node docs/audit/poc/lsp-benchmark.js 40000
node docs/audit/poc/lsp-benchmark.js 100000
```

The benchmark argument is the number of trajectory segments; each segment
produces two lines. `40000` ≈ 80k lines, `100000` ≈ 200k lines.

The scripts bundle the relevant TypeScript entry points with the extension's
own `esbuild` into the OS temp directory. No production build artifacts are
modified.

