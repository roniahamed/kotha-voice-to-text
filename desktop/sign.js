// Signs the Mac app with the project's own certificate, so that macOS sees each update as the same app:
// updates install, and the Accessibility permission stays. Without the certificate, as in a fork, the build is unsigned.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export default function sign({ electronPlatformName, appOutDir, packager }) {
  const { KOTHA_CERTIFICATE: certificate, KOTHA_CERTIFICATE_PASSWORD: password } = process.env;
  if (electronPlatformName !== 'darwin' || !certificate) return;
  const dir = mkdtempSync(join(tmpdir(), 'kotha-sign-'));
  const keychain = join(dir, 'kotha.keychain');
  const file = join(dir, 'kotha.p12');
  const security = (...args) => execFileSync('security', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    writeFileSync(file, Buffer.from(certificate, 'base64'), { mode: 0o600 });
    security('create-keychain', '-p', password, keychain);
    security('unlock-keychain', '-p', password, keychain);
    security('import', file, '-k', keychain, '-P', password, '-T', '/usr/bin/codesign');
    security('set-key-partition-list', '-S', 'apple-tool:,apple:', '-s', '-k', password, keychain);
    // codesign finds a key only in the keychains of the user's list. Deleting the keychain takes it off again.
    const others = [...security('list-keychains', '-d', 'user').matchAll(/"(.+)"/g)].map(([, path]) => path);
    security('list-keychains', '-d', 'user', '-s', keychain, ...others);
    const [, identity] = security('find-identity', '-p', 'codesigning', keychain).match(/\b([0-9A-F]{40})\b/);
    const app = join(appOutDir, `${packager.appInfo.productFilename}.app`);
    execFileSync('codesign', ['--force', '--deep', '--sign', identity, '--keychain', keychain, app], { stdio: 'inherit' });
    execFileSync('codesign', ['--verify', '--deep', '--strict', app], { stdio: 'inherit' });
  } finally {
    security('delete-keychain', keychain);
    rmSync(dir, { recursive: true });
  }
}
