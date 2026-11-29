# Contributing & Feedback (`KRL Engineering Toolkit`)

Thank you for helping improve **KRL Engineering Toolkit for KUKA® Robotics**!

> **Repository Scope:** `LiskinLabs/kuka-krl-extension` is the **public documentation, demo workspace, and release showcase repository** (the compiled extension is distributed via VS Code Marketplace, Open VSX, and GitHub Releases).

## Reporting KRL Parser, Diagnostics, or Live Controller Issues

1. Search existing [GitHub Issues](https://github.com/LiskinLabs/kuka-krl-extension/issues) first.
2. Include in your report:
   - Extension version (e.g., `v1.9.28`) and IDE (VS Code / Cursor / Windsurf).
   - Target controller generation & KSS version (`KSS 5.4–8.7`, `VSS / VKRC 8.3–8.7`, or `iiQKA.OS2 9.0–9.3`).
   - A **minimal, sanitized `.src` / `.dat` / `.sub` reproduction snippet** (never upload confidential customer CAD, safety configs, or proprietary plant backups).

## Improving Documentation & Translations

Pull requests are welcome for:
- Technical documentation guides in `docs/` (`en`, `ru`, `de`, `tr`, `es`, `it`).
- Typos, broken links, or clarifications in `README*.md` and `SUPPORT.md`.
- Minimal non-confidential demo `.src`/`.dat` examples in `demo-workspace/`.

Before opening a documentation PR, you can preview the VitePress site locally:

```bash
cd docs
npm install
npm run docs:dev
```

## Commercial Support & Feature Requests

For priority industrial bugs, custom KSS / tech-package parity requests, or B2B procurement, open the **KRL: Direct Engineering Support** command (`krl.openTelegramChat`) inside VS Code or contact **[info@liskinlabs.com](mailto:info@liskinlabs.com)**.

## License

Contributions to public documentation and examples are governed by the terms in [LICENSE.txt](LICENSE.txt).
