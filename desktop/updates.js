// Fetches new versions from the project's GitHub releases.
import updater from 'electron-updater';
import { app } from 'electron';

const { autoUpdater } = updater;
const SIX_HOURS = 6 * 60 * 60 * 1000;

/** What is known about newer versions: checking, latest, downloading, ready or failed. */
export let updates = { state: 'latest' };
export let checkForUpdates = () => {};

/** Calls onReady(version, install) once a newer version is downloaded and checked. */
export function watchForUpdates(onReady) {
  if (!app.isPackaged) return;
  // Installing on Linux asks for a password, which must not happen while the computer shuts down.
  autoUpdater.autoInstallOnAppQuit = process.platform !== 'linux';
  autoUpdater.on('error', (error) => { console.error(error); updates = { state: 'failed' }; });
  autoUpdater.on('checking-for-update', () => { updates = { state: 'checking' }; });
  autoUpdater.on('update-not-available', () => { updates = { state: 'latest' }; });
  autoUpdater.on('update-available', ({ version }) => { updates = { state: 'downloading', version }; });
  autoUpdater.on('update-downloaded', ({ version }) => {
    updates = { state: 'ready', version };
    onReady(version, () => autoUpdater.quitAndInstall(true, true));
  });
  checkForUpdates = () => {
    if (!['checking', 'downloading'].includes(updates.state)) autoUpdater.checkForUpdates().catch(() => {}); // Already reported by the error event.
  };
  checkForUpdates();
  setInterval(checkForUpdates, SIX_HOURS);
}
