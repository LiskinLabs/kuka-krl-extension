/**
 * Measures first-diagnostics latency for a synthetic KRL trajectory.
 *
 * Usage:
 *   node docs/audit/poc/lsp-benchmark.js 40000
 *   node docs/audit/poc/lsp-benchmark.js 200000
 *
 * The argument is the number of trajectory segments; each segment produces
 * two lines (comment + motion), so 200000 segments = ~400k lines.
 * Default: 20000 segments (~40k lines).
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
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

const segments = Math.max(1, Number(process.argv[2] || 20000));
const work = path.join(outDir, "bench-workspace");
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(work, { recursive: true });

const lines = [
  "&ACCESS RVP",
  "&REL 1",
  "DEF big_program()",
  "  DECL INT i",
  "  DECL REAL r",
  "  DECL BOOL b",
  "  DECL E6POS p1",
  "  DECL E6POS p2",
];
for (let i = 0; i < segments; i++) {
  const n = i % 50;
  lines.push(`  ; segment ${i}`);
  lines.push(n % 10 === 0 ? `  PTP P${n} C_DIS` : `  LIN P${n} C_DIS`);
}
lines.push("END");
const text = lines.join("\n");
const file = path.join(work, "big.src");
fs.writeFileSync(file, text, "utf8");
const uri = "file:///" + file.replace(/\\/g, "/");

const settings = {
  workspaceScan: false,
  diagnosticsEnabled: true,
  checkGeneralSyntax: true,
  checkSafetySpeeds: true,
  checkToolBaseInit: true,
  checkBlockBalance: true,
  checkDeadCode: true,
  checkTypeUsage: true,
  checkKrlConstraints: true,
  checkUnusedVariables: true,
  checkDuplicateNames: true,
  checkAdvanceRun: true,
  checkIoRanges: true,
  checkDatIntegrity: true,
  checkCircSyntax: true,
  checkInterrupts: true,
  checkFoldBalance: true,
  checkWorkspaceDuplicates: true,
  checkSubmitWait: true,
  checkRobotReach: true,
  checkMotionFoldSync: true,
  checkVassStandard: true,
  checkPathApproximation: true,
  checkSwitchPoints: true,
  checkLongSegments: true,
  checkVassStrictRules: true,
  checkFileHeaders: true,
  checkBrakeUsage: true,
  checkShadowedVariables: true,
  checkUtf8Bom: true,
  isPro: true,
};

const child = spawn(process.execPath, [serverBundle, "--stdio"], {
  cwd: root,
  stdio: ["pipe", "pipe", "pipe"],
});
let buffer = Buffer.alloc(0);
let stage = "init";
let start = 0;
const send = (message) => {
  const body = JSON.stringify(message);
  child.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
};
const onMessage = (message) => {
  if (message.id === 1 && stage === "init") {
    stage = "open";
    send({ jsonrpc: "2.0", method: "custom/updateSettings", params: settings });
    setTimeout(() => {
      send({ jsonrpc: "2.0", method: "initialized", params: {} });
      setTimeout(() => {
        start = Date.now();
        send({
          jsonrpc: "2.0",
          method: "textDocument/didOpen",
          params: {
            textDocument: {
              uri,
              languageId: "krl",
              version: 1,
              text,
            },
          },
        });
      }, 150);
    }, 150);
  }
  if (message.method === "textDocument/publishDiagnostics" && stage === "open") {
    const elapsed = Date.now() - start;
    console.log(
      JSON.stringify({
        segments,
        lines: lines.length,
        bytes: Buffer.byteLength(text),
        firstDiagnosticsMs: elapsed,
        diagnostics: message.params.diagnostics.length,
      }, null, 2),
    );
    child.kill("SIGKILL");
    process.exit(0);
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
    workspaceFolders: [{ uri: "file:///" + work.replace(/\\/g, "/"), name: "bench" }],
  },
});
setTimeout(() => {
  console.error("timeout");
  child.kill("SIGKILL");
  process.exit(2);
}, 180000);

