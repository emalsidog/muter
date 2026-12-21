import { app } from 'electron';

import { isDebug } from './util';

import { AppController } from './app/app.controller';
import { ElevationController } from './elevation/elevation.controller';

import { logger } from './logger';

app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('ignore-gpu-blocklist');

// Handle --create-task before anything else.
// This instance was launched elevated by PowerShell runas — create the task and exit.
if (!isDebug() && process.argv.includes('--create-task')) {
  ElevationController.createTaskAndExit();
  process.exit(0);
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
  process.exit(0);
}

if (process.env.NODE_ENV === 'production') {
  app.setAppUserModelId('org.erb.Muter');
}

if (isDebug()) {
  app.setAppUserModelId('org.erb.Muter');
}

const main = async () => {
  try {
    if (isDebug()) {
      const { default: electronDebug } = await import('electron-debug');
      electronDebug();
    }

    await app.whenReady();

    if (!isDebug() && !ElevationController.isElevated()) {
      if (ElevationController.isTaskRegistered()) {
        // Task already set up — relaunch elevated silently, no UAC prompt
        ElevationController.relaunchViaTask();
        return;
      }

      // First time — ask the user once
      const setupDone = await ElevationController.promptOneTimeSetup();
      if (setupDone) {
        ElevationController.relaunchViaTask();
        return;
      }
      // User skipped — continue without elevation (hotkeys won't work in elevated games)
    }

    const appController = new AppController();
    await appController.init();
  } catch (error) {
    logger.error(`Error starting app`, error);
    app.quit();
  }
};

main();
