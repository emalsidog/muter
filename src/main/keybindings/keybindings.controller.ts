import { globalShortcut } from 'electron';

import { MuterApiController } from 'main/muter-api/muter-api.controller';
import { AppStateController } from 'main/app-state/app-state.controller';
import { StatsController } from 'main/stats/stats.controller';
import { OverlayWindowController } from 'main/overlay-window/overlay-window.controller';

import { Process } from 'common/types';

import { getProcessTitle } from 'common/util/get-process-title.util';

import { store } from '../store';

export class KeybindingsController {
  constructor(
    private appStateController: AppStateController,
    private muterApiController: MuterApiController,
    private overlayWindowController: OverlayWindowController,
    private statsController: StatsController,
  ) {}

  unregisterMuteCurrentActiveProcess() {
    const keybinding =
      store.get('settings').keybindings.muteCurrentActiveProcess;

    if (!keybinding) {
      return;
    }

    if (globalShortcut.isRegistered(keybinding)) {
      globalShortcut.unregister(keybinding);
    }
  }

  registerMuteCurrentActiveProcess() {
    try {
      const keybinding =
        store.get('settings').keybindings.muteCurrentActiveProcess;

      if (!keybinding) {
        return;
      }

      if (globalShortcut.isRegistered(keybinding)) {
        globalShortcut.unregister(keybinding);
      }

      globalShortcut.register(keybinding, async () => {
        try {
          const activeProcess =
            await this.muterApiController.getActiveProcess();
          const processes = this.appStateController.get('processes');

          if (Object.keys(processes).includes(activeProcess.processName)) {
            const process = processes[activeProcess.processName];
            await this.mute(process);
          }
        } catch (error) {
          console.error(error);
        }
      });
    } catch (error) {
      console.error(`Error during muting current active process`, error);
    }
  }

  registerAll() {
    this.registerMuteCurrentActiveProcess();
  }

  unregisterAll() {
    globalShortcut.unregisterAll();
  }

  private async mute(process: Process) {
    const { processName, icon, muted } = process;

    await this.muterApiController.muteProcess(processName);

    process.muted = !muted;

    const processTitle = getProcessTitle(process);

    this.overlayWindowController.sendNotification({
      title: processTitle,
      description: process.muted ? 'Muted' : 'Unmuted',
      icon,
    });

    this.statsController.updateStats({
      processName,
      processIcon: icon,
      processTitle,
    });
  }
}
