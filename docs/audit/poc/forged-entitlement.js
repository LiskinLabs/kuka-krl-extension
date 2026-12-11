/**
 * Reproduces the forgeable entitlement token accepted by server/core.ts.
 *
 * Starts the bundled language server, opens a VKRC file, and sends
 * custom/updateSettings with:
 *  - isPro: false -> the server emits vkrc-pro-gated.
 *  - isPro: true + a token computed from the static constants in the bundle
 *    -> the gate disappears.
 *
 * No license key, vendor server or production worker is used.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");

const root = path.resolve(__dirname, "../../..");
const esbuild = require(path.join(root, "extension/node_modules/esbuild"));
const outDir = path.join(os.tmpdir(), "krl-audit-poc");
fs.mkdirSync(outDir, { recursive: true });

const serverBundle = path.join(outDir, "core-dev.js");
esbuild.buildSync({
  entryPoints: [path.join(root, "extension/server/src/core.ts")],
  bundle: true,
  outfile: serverBundle,
  external: ["vscode"],
  format: "cjs",
  platform: "node",
  target: "node18",
  logLevel: "silent",
});

const work = path.join(outDir, "vkrc-workspace");
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(work, { recursive: true });

const source = [
  "&ACCESS RVP",
  "&PARAM TPVW_VERSION = 8.3.17",
  "&PARAM EDITMASK = Folge999",
  "DEF FOLGE1()",
  "  ; VASS sequence",
  "  PTP HOME",
  "END",
].join("\n");
const file = path.join(work, "folge1.src");
fs.writeFileSync(file, source, "utf8");
const uri = "file:///" + file.replace(/\\/g, "/");

// These constants are present in the shipped bundle.
const SALT = "LiskinLabs_KUKA_KRL_Core_Integrity_Seal_2026";
const SEED = "Liskin_KRL_Entitlement_Dual_Vector_Token_9841";
const payload = {
  key: "KRL-PRO-FORGED-AUDIT",
  hardwareId: "0123456789abcdef0123456789abcdef",
  expiresAt: Date.now() + 10 * 365 * 24 * 3600 * 1000,
  isTrial: false,
};
const data = `${payload.key}:${payload.hardwareId.toLowerCase()}:${payload.expiresAt}:pro:${SEED}`;
const token = crypto.createHmac("sha256", SALT).update(data).digest("hex");

function run(withToken) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [serverBundle, "--stdio"], {
      cwd: root,
      stdio: ["pipe", "pipe", "pipe"],
    });
    let buffer = Buffer.alloc(0);
    let stage = "init";
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      try { child.kill("SIGKILL"); } catch {}
      resolve(result);
    };
    const send = (message) => {
      const body = JSON.stringify(message);
      child.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
    };
    const onMessage = (message) => {
      if (message.id === 1 && stage === "init") {
        stage = "open";
        send({ jsonrpc: "2.0", method: "initialized", params: {} });
        const settings = {
          workspaceScan: false,
          diagnosticsEnabled: true,
          checkVassStandard: true,
          isPro: false,
        };
        if (withToken) {
          settings.isPro = true;
          settings.entitlementToken = token;
          settings.entitlementPayload = payload;
        }
        send({ jsonrpc: "2.0", method: "custom/updateSettings", params: settings });
        setTimeout(() => {
          send({
            jsonrpc: "2.0",
            method: "textDocument/didOpen",
            params: {
              textDocument: {
                uri,
                languageId: "krl",
                version: 1,
                text: source,
              },
            },
          });
        }, 150);
      }
      if (message.method === "textDocument/publishDiagnostics" && stage === "open") {
        const codes = (message.params.diagnostics || [])
          .map((d) => d.code)
          .filter(Boolean);
        finish({ codes, total: message.params.diagnostics.length });
      }
    };
    child.stdout.on("data", (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      for (;;) {
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd < 0) break;
        const header = buffer.subarray(0, headerEnd).toString();
        const length = Number((header.match(/Content-Length:\s*(\d+)/i) || [])[1]);
        if (!length || buffer.length < headerEnd + 4 + length) break;
        const body = buffer.subarray(headerEnd + 4, headerEnd + 4 + length).toString();
        buffer = buffer.subarray(headerEnd + 4 + length);
        try { onMessage(JSON.parse(body)); } catch {}
      }
    });
    send({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        processId: process.pid,
        rootUri: "file:///" + work.replace(/\\/g, "/"),
        capabilities: {},
        workspaceFolders: [{ uri: "file:///" + work.replace(/\\/g, "/"), name: "vkrc" }],
      },
    });
    setTimeout(() => finish({ timeout: true }), 20000);
  });
}

(async () => {
  const noToken = await run(false);
  const forged = await run(true);
  console.log("NO TOKEN     ", JSON.stringify(noToken));
  console.log("FORGED TOKEN ", JSON.stringify(forged));
  console.log(
    "gate bypassed:",
    noToken.codes?.includes("vkrc-pro-gated") &&
      !forged.codes?.includes("vkrc-pro-gated"),
  );
})();

