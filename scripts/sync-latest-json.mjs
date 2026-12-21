import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");
const docsJsonDir = path.join(rootDir, "docs", "json");

function getHighestVersionDir(directory) {
    const entries = fs.readdirSync(directory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^v\d+$/.test(entry.name))
        .map((entry) => ({ name: entry.name, version: Number(entry.name.slice(1)) }))
        .sort((a, b) => b.version - a.version);

    if (entries.length === 0) {
        throw new Error(`No versioned folders (v1, v2, ...) found in ${directory}`);
    }
    return entries[0].name;
}

const latestVersion = getHighestVersionDir(srcDir);
const entryFile = path.join(srcDir, latestVersion, "index.js");
const { default: versionExport } = await import(pathToFileURL(entryFile).href);

const payload = {
    version: versionExport.version ?? latestVersion,
    technology: versionExport.technology,
    estrees: versionExport.estrees,
    layouts: versionExport.layouts
};

const jsonText = `${JSON.stringify(payload, null, 2)}\n`;

const targetVersionDir = path.join(docsJsonDir, latestVersion);
if (fs.existsSync(targetVersionDir)) {
    fs.rmSync(targetVersionDir, { recursive: true, force: true });
}
fs.mkdirSync(targetVersionDir, { recursive: true });

fs.writeFileSync(path.join(targetVersionDir, "index.json"), jsonText, "utf8");
fs.writeFileSync(path.join(docsJsonDir, "index.json"), jsonText, "utf8");
console.log(`Exported ${latestVersion} JSON bundle to docs/json/${latestVersion}/index.json and docs/json/index.json`);
