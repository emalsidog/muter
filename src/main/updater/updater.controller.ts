import { app } from 'electron';
import { autoUpdater } from 'electron-updater';

import { AppStateController } from 'main/app-state/app-state.controller';
import { MainWindowController } from 'main/main-window/main-window.controller';

import { logger } from 'main/logger';
import { Channels } from 'main/ipc/ipc.types';

export class UpdaterController {
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor(
    private appStateController: AppStateController,
    private mainWindowController: MainWindowController,
  ) {}

  init(): void {
    if (!app.isPackaged) return;

    autoUpdater.logger = logger;
    autoUpdater.autoInstallOnAppQuit = false;

    autoUpdater.on('error', (error) => logger.error('Update failed', error));
    autoUpdater.on('update-downloaded', ({ version }) => {
      this.onUpdateReady(version);
    });

    this.check();
    this.intervalId = setInterval(() => this.check(), 4 * 60 * 60 * 1000);
  }

  install() {
    if (!this.appStateController.get('updateVersion')) {
      return;
    }

    autoUpdater.quitAndInstall(true, true);
  }

  private check(): void {
    autoUpdater.checkForUpdates().catch();
  }

  private onUpdateReady(version: string) {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this.appStateController.set('updateVersion', version);

    this.mainWindowController.mainWindow?.webContents.send(
      Channels.UPDATE_READY,
      version,
    );
  }
}
