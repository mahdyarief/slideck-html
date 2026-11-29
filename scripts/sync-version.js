#!/usr/bin/env node
/* Samakan versi plugin Claude Code dengan package.json.
   - Tanpa argumen: tulis versi package.json ke .claude-plugin/plugin.json (dipanggil hook `npm version`).
   - --check: hanya periksa; keluar 1 bila berbeda (dipakai workflow rilis).
   Claude Code memperbarui plugin dari marketplace ketika versi di plugin.json berubah. */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const pluginPath = path.join(ROOT, ".claude-plugin", "plugin.json");
const raw = fs.readFileSync(pluginPath, "utf8");
const plugin = JSON.parse(raw);

if (process.argv.includes("--check")) {
  if (plugin.version !== pkg.version) {
    console.error(`x versi tidak sama: package.json ${pkg.version}, plugin.json ${plugin.version}. Jalankan: node scripts/sync-version.js`);
    process.exit(1);
  }
  console.log(`ok versi ${pkg.version} sama di package.json dan plugin.json`);
  process.exit(0);
}

if (plugin.version === pkg.version) {
  console.log(`ok plugin.json sudah ${pkg.version}`);
  process.exit(0);
}
const eol = raw.includes("\r\n") ? "\r\n" : "\n";
plugin.version = pkg.version;
fs.writeFileSync(pluginPath, JSON.stringify(plugin, null, 2).replace(/\n/g, eol) + eol);
console.log(`ok plugin.json -> ${pkg.version}`);
