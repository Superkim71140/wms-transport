#!/usr/bin/env node
/**
 * Zero-secret MCP launcher for Google Search Console (Suganthan GSC MCP & AminForou mcp-gsc backup).
 * Reads GSC credentials dynamically from `.env.local` (or process.env) at runtime:
 *   1. GSC_KEY_FILE_PATH (preferred for local dev)
 *   2. GSC_SERVICE_ACCOUNT_EMAIL + GSC_PRIVATE_KEY (synthesizes an ephemeral temp key file cleaned up on exit)
 * Property defaults to `sc-domain:wms-transport.com` unless `GSC_SITE_URL` is set.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const isBackup = process.argv.includes("--backup");

function parseEnvFile(filePath) {
  const vars = {};
  if (!fs.existsSync(filePath)) return vars;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    vars[key] = val;
  }
  return vars;
}

const dotEnvLocal = parseEnvFile(path.join(ROOT, ".env.local"));
const env = { ...dotEnvLocal, ...process.env };

let keyFilePath = env.GSC_KEY_FILE || env.GSC_KEY_FILE_PATH || env.GSC_CREDENTIALS_PATH || "";
let tempKeyFile = null;

if (!keyFilePath && env.GSC_SERVICE_ACCOUNT_EMAIL && env.GSC_PRIVATE_KEY) {
  const privateKey = env.GSC_PRIVATE_KEY.replace(/\\n/g, "\n");
  const tokenId = crypto.randomBytes(8).toString("hex");
  tempKeyFile = path.join(os.tmpdir(), `wms-gsc-sa-${process.pid}-${tokenId}.json`);
  const payload = {
    type: "service_account",
    client_email: env.GSC_SERVICE_ACCOUNT_EMAIL,
    private_key: privateKey,
    token_uri: "https://oauth2.googleapis.com/token",
  };
  fs.writeFileSync(tempKeyFile, JSON.stringify(payload), { mode: 0o600 });
  keyFilePath = tempKeyFile;
}

const cleanup = () => {
  if (tempKeyFile && fs.existsSync(tempKeyFile)) {
    try {
      fs.unlinkSync(tempKeyFile);
    } catch {
      // ignore cleanup error
    }
  }
};

process.on("exit", cleanup);
process.on("SIGINT", () => {
  cleanup();
  process.exit(130);
});
process.on("SIGTERM", () => {
  cleanup();
  process.exit(143);
});

const siteUrl = env.GSC_SITE_URL || "sc-domain:wms-transport.com";
const childEnv = {
  ...process.env,
  GSC_AUTH_MODE: env.GSC_AUTH_MODE || "service_account",
  GSC_SITE_URL: siteUrl,
  ...(keyFilePath
    ? {
        GSC_KEY_FILE: keyFilePath,
        GSC_CREDENTIALS_PATH: keyFilePath,
      }
    : {}),
  GSC_DATA_STATE: env.GSC_DATA_STATE || "all",
};

const isWin = process.platform === "win32";
const command = isBackup
  ? "uvx"
  : isWin
    ? "npx.cmd"
    : "npx";
const args = isBackup
  ? ["mcp-search-console"]
  : ["-y", "suganthan-gsc-mcp"];

const child = spawn(command, args, {
  stdio: "inherit",
  env: childEnv,
  shell: isWin && !isBackup,
});

child.on("close", (code) => {
  cleanup();
  process.exit(code ?? 0);
});
