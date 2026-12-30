#!/usr/bin/env node
// Generates electron-updater manifest YAML files (latest-mac.yml / latest.yml / latest-linux.yml)
// so existing Kotha v1.8.1 (Electron) installs auto-update seamlessly into Kotha v1.8.2+ (Rust/Tauri).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const version = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const dir = process.argv[2] ?? 'bridge';
const date = new Date().toISOString();

function entry(filePath) {
  const buf = readFileSync(filePath);
  return {
    url: basename(filePath),
    sha512: createHash('sha512').update(buf).digest('base64'),
    size: statSync(filePath).size,
  };
}

function writeManifest(outName, files) {
  if (!files.length) return;
  const primary = files[0];
  const lines = [
    `version: ${version}`,
    'files:',
    ...files.flatMap((f) => [
      `  - url: ${f.url}`,
      `    sha512: ${f.sha512}`,
      `    size: ${f.size}`,
    ]),
    `path: ${primary.url}`,
    `sha512: ${primary.sha512}`,
    `releaseDate: '${date}'`,
  ];
  writeFileSync(join(dir, outName), lines.join('\n') + '\n', 'utf8');
  console.log(`Generated ${join(dir, outName)} (${files.length} file(s))`);
}

const macFiles = ['Kotha-mac-arm64.zip', 'Kotha-mac-x64.zip']
  .map((f) => join(dir, f))
  .filter(existsSync)
  .map(entry);
writeManifest('latest-mac.yml', macFiles);

const winFiles = ['Kotha-windows.exe']
  .map((f) => join(dir, f))
  .filter(existsSync)
  .map(entry);
writeManifest('latest.yml', winFiles);

const linuxFiles = ['Kotha-linux.deb']
  .map((f) => join(dir, f))
  .filter(existsSync)
  .map(entry);
writeManifest('latest-linux.yml', linuxFiles);
