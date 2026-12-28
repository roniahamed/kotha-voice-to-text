import { app } from 'electron';

// Electron is not ready until this file has finished, so the app itself starts from the next one.
if (app.requestSingleInstanceLock()) app.whenReady().then(() => import('./app.js'));
else app.exit();
