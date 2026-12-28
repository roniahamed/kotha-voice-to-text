// Fetches new versions from the project's GitHub releases.
import updater from 'electron-updater';
import { app } from 'electron';

const { autoUpdater } = updater;
const SIX_HOURS = 6 * 60 * 60 * 1000;

/** Calls onReady(version, install) once a newer version is downloaded and checked. */
export function watchForUpdates(onReady) {
  if (!app.isPackaged) return;
  // Installing on Linux asks for a password, which must not happen while the computer shuts down.
  autoUpdater.autoInstallOnAppQuit = process.platform !== 'linux';
  autoUpdater.on('error', console.error);
  autoUpdater.on('update-downloaded', ({ version }) => onReady(version, () => autoUpdater.quitAndInstall(true, true)));
  const check = () => autoUpdater.checkForUpdates().catch(() => {}); // Already reported by the error event.
  check();
  setInterval(check, SIX_HOURS);
}
