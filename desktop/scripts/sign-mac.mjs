#!/usr/bin/env node
// Signs Kotha.app on macOS with the project's own certificate (KOTHA_CERTIFICATE) so macOS & Squirrel.Mac
// recognize every release (including v1.5–v1.8.1 Electron -> v1.8.3+ Rust) as the exact same app:
// auto-updates install cleanly and Accessibility permissions persist across updates.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const appPath = process.argv[2];
if (!appPath || !existsSync(appPath)) {
  console.error(`Usage: node sign-mac.mjs <path-to-Kotha.app> (got: ${appPath ?? 'none'})`);
  process.exit(1);
}

const { KOTHA_CERTIFICATE: certificate, KOTHA_CERTIFICATE_PASSWORD: password = '' } = process.env;
if (!certificate) {
  console.log('KOTHA_CERTIFICATE not set — skipping macOS code signing (unsigned build).');
  process.exit(0);
}

const dir = mkdtempSync(join(tmpdir(), 'kotha-sign-'));
const keychain = join(dir, 'kotha.keychain-db');
const file = join(dir, 'kotha.p12');
const kcPass = password || 'kotha-build-temp';

const security = (...args) =>
  execFileSync('security', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

try {
  writeFileSync(file, Buffer.from(certificate, 'base64'), { mode: 0o600 });
  security('create-keychain', '-p', kcPass, keychain);
  security('unlock-keychain', '-p', kcPass, keychain);
  security('import', file, '-k', keychain, '-P', password, '-T', '/usr/bin/codesign');
  security('set-key-partition-list', '-S', 'apple-tool:,apple:', '-s', '-k', kcPass, keychain);

  // codesign only finds keys in keychains listed in the user's keychain search list.
  const others = [...security('list-keychains', '-d', 'user').matchAll(/"(.+)"/g)].map(([, p]) => p);
  security('list-keychains', '-d', 'user', '-s', keychain, ...others);

  // IMPORTANT: Do NOT pass `-v` to `find-identity` — self-signed project certificates are filtered out by `-v`!
  const identities = security('find-identity', '-p', 'codesigning', keychain);
  const match = identities.match(/\b([0-9A-F]{40})\b/);
  if (!match) {
    throw new Error(`No codesigning identity found in KOTHA_CERTIFICATE!\nOutput:\n${identities}`);
  }
  const identity = match[1];
  console.log(`Signing ${appPath} with identity ${identity}…`);

  execFileSync(
    'codesign',
    ['--force', '--deep', '--sign', identity, '--keychain', keychain, appPath],
    { stdio: 'inherit' },
  );
  execFileSync('codesign', ['--verify', '--deep', '--strict', appPath], { stdio: 'inherit' });

  const info = spawnSync('codesign', ['-dvvv', appPath], { encoding: 'utf8' });
  const reqs = spawnSync('codesign', ['-d', '-r', '-', appPath], { encoding: 'utf8' });
  const combined = `${info.stdout ?? ''}\n${info.stderr ?? ''}\n${reqs.stdout ?? ''}\n${reqs.stderr ?? ''}`;
  console.log((reqs.stdout || reqs.stderr || '').trim());

  if (combined.includes('Signature=adhoc')) {
    throw new Error(`Code signing verification failed: app is still adhoc-signed!\n${combined}`);
  }
  if (!combined.includes('com.softnove.kotha')) {
    throw new Error(`Code signing verification failed: bundle identifier com.softnove.kotha not bound!\n${combined}`);
  }
  console.log('Successfully signed and verified Kotha.app!');
} finally {
  try {
    security('delete-keychain', keychain);
  } catch {
    // ignore cleanup errors
  }
  rmSync(dir, { recursive: true, force: true });
}
