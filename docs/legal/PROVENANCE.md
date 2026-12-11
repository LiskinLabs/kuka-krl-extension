# Source Provenance & Legal Hygiene

This document records what is original code, what is interface metadata, and what is
deliberately excluded from the shipped extension. It is intended for legal review of
the paid KUKA KRL Engineering Toolkit.

## 1. Original implementation

All executable extension code is original TypeScript/JavaScript written for this
project:

- `extension/client/src/**` — VS Code client, UI, reports, live bridge, gRPC client.
- `extension/server/src/**` — KRL language server, diagnostics, parsers, analyzers.
- `extension/tests/**` — original test suites.

No KUKA source file, KUKA C# implementation, or KUKA compiled assembly is copied into
these directories.

## 2. Interface facts, not source code

The following categories are functional interface information required for
interoperability. They are independently re-expressed, not copied source code:

- KRL language keywords, motion commands, system-variable names, types and array
  dimensions.
- Inline-form `;FOLD` / `;Params` key names and the `%R` metadata tokens emitted by
  the controller's inline-form serializer.
- gRPC service names, method names, protobuf field numbers and wire types used by
  `Kuka.InstanceManagement.Grpc`, `Kuka.RuntimeManagement.Grpc`,
  `Kuka.ProjectManagement.Grpc` and `Kuka.FileHandling.Grpc`.
- WCF NetTcp (`[MS-NMF]`, `[MC-NBFS]`/`[MC-NBFX]`) endpoint names, SOAP actions and
  data-contract element names used by KSS 8.x OnlineServices (`IDataAccessService`,
  `IRuntimeMessageWindowService`, `IOptionPackageService`, `ITraceService`,
  `IFileHandlingService`) on ports 49002, 49004, 49006 and 49010.
- Neutral short descriptions of KRL behavior written for this project.

The gRPC/FileHandling and WCF NetTcp contracts align with standard wire
interfaces as interoperability specifications. The TypeScript
implementations in `extension/client/src/features/iiqkaClient.ts` and
`extension/client/src/features/wcfOnlineClient.ts` are original.

## 3. Not shipped

The VSIX does **not** contain:

- `Kuka.DeviceManager.Client*.dll`, `Kuka.InstanceFileSystem.dll`, or any other KUKA
  managed/native binary.
- KSS system sources (`bas.src`, `MsgLib.src`, `collmonlib.src`, `sps.sub`).
- KSS machine data (`$config.dat`, `$machine.dat`, `$robcor.dat`, etc.).
- Decompiled C# files or decompiler output.
- Customer backups, serial numbers, passwords, tokens or HWID data.

`extension/scripts/verify_vsix_clean.js` enforces this by hash, entry-path and
text-pattern gates. `extension/scripts/verify_source_clean.js` enforces the
third-party product-name gate over source and tests.

## 4. Open-source dependencies

The minified bundles include open-source libraries such as `@grpc/grpc-js`,
`protobufjs`, the VS Code language client/server packages and Mermaid. Their licenses
and project URLs are listed in `extension/THIRD_PARTY_NOTICES.txt`, which is shipped
with the VSIX and includes the full Apache-2.0, BSD-3-Clause, MIT and BlueOak-1.0.0
license texts.

These libraries are not KUKA software. They are used under their respective licenses.

## 5. Clean-room statement

- No KUKA source code was copied into the extension.
- No KUKA binary is redistributed.
- Public/wire-level interface facts (service names, field numbers, method signatures)
  documented for gRPC interoperability are used as reference; no proprietary assemblies are part of the product.
- The implementation, wording, diagnostics and report templates are original.

For a formal legal opinion, review this document together with
`extension/THIRD_PARTY_NOTICES.txt`, `extension/LICENSE.txt`, and the output of
`node extension/scripts/verify_vsix_clean.js`.
