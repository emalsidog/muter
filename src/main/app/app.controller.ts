import { app } from 'electron';

import { OverlayWindowController } from 'main/overlay-window/overlay-window.controller';
import { IpcController } from '../ipc/ipc.controller';
import { MainWindowController } from '../main-window/main-window.controller';
import { MuterApiController } from '../muter-api/muter-api.controller';
import { AppStateController } from '../app-state/app-state.controller';
import { KeybindingsController } from '../keybindings/keybindings.controller';
import { NativeThemeController } from '../theme/native-theme.controller';
import { TrayController } from '../tray/tray.controller';
import { ProcessesController } from '../interval/processes.controller';
import { StatsController } from '../stats/stats.controller';

import { store } from '../store';
import { UpdaterController } from 'main/updater/updater.controller';

export class AppController {
  private appStateController = new AppStateController();

  private overlayWindowController = new OverlayWindowController();

  private muterApiController = new MuterApiController(
    this.overlayWindowController,
  );

  private mainWindowController = new MainWindowController(
    this.appStateController,
  );

  private statsController = new StatsController(this.mainWindowController);

  private keybindingsController = new KeybindingsController(
    this.appStateController,
    this.muterApiController,
    this.overlayWindowController,
    this.statsController,
  );

  private nativeThemeController = new NativeThemeController(
    this.mainWindowController,
  );

  private trayController = new TrayController(
    this.appStateController,
    this.mainWindowController,
  );

  private processesController = new ProcessesController(
    this.muterApiController,
    this.appStateController,
    this.mainWindowController,
  );

  private updaterController = new UpdaterController(
    this.appStateController,
    this.mainWindowController,
  );

  private ipcController = new IpcController(
    this.appStateController,
    this.mainWindowController,
    this.keybindingsController,
    this.overlayWindowController,
    this.updaterController,
  );

  async init() {
    app.on('before-quit', () => this.onBeforeQuit());
    app.on('second-instance', () => this.onSecondInstance());
    app.on('activate', () => this.onActivate());
    app.on('will-quit', () => this.muterApiController.dispose());

    try {
      this.mainWindowController.onHidden = () => {
        this.keybindingsController.registerAll();
      };

      await app.whenReady();
      await this.processesController.start();
      // await this.muterApiController.subscribeToMedia();

      const settings = store.get('settings');
      if (settings.overlay.enabled) {
        this.overlayWindowController.create();
      }
      this.keybindingsController.registerAll();
      this.ipcController.init();
      this.trayController.build();
      this.nativeThemeController.init();

      this.handleInitialVisibility();

      this.updaterController.init();
    } catch (error) {
      console.error(`Error initializing app`, error);
    }
  }

  private handleInitialVisibility() {
    const settings = store.get('settings');

    if (!settings.startMinimized) {
      this.mainWindowController.create();
    }
  }

  private onBeforeQuit() {
    this.appStateController.set('isQuitting', true);
  }

  private onSecondInstance() {
    if (this.mainWindowController.mainWindow) {
      if (this.mainWindowController.mainWindow.isMinimized()) {
        this.mainWindowController.mainWindow.restore();
      }

      this.mainWindowController.mainWindow.show();
      this.mainWindowController.mainWindow.focus();
    } else {
      this.mainWindowController.create();
    }
  }

  private onActivate() {
    if (!this.mainWindowController.mainWindow) {
      this.mainWindowController.create();
    }
  }
}
