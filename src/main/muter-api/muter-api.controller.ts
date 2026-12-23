import { spawn } from 'child_process';
import { randomUUID } from 'crypto';
import readline from 'readline';

import type { Process, ProcessesMap } from 'common/types';
import { getMuterApiPath } from './muter-api.util';
import type {
  MuterApiActiveProcessData,
  MuterApiCommand,
  MuterApiProcessesListData,
  MuterApiResponse,
  Deferred,
} from './muter-api.types';

export class MuterApiController {
  private pendingRequests = new Map<string, Deferred<any>>();

  private muterApiProcess = spawn(getMuterApiPath(), [], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  constructor() {
    const rl = readline.createInterface({
      input: this.muterApiProcess.stdout,
      terminal: false,
    });

    rl.on('line', (line) => {
      try {
        const response = JSON.parse(line) as MuterApiResponse;
        if (!response) return;

        const pendingRequest = this.pendingRequests.get(response.RequestId);
        if (!pendingRequest) return;

        if (response.Status === 'SUCCESS') {
          pendingRequest.resolve(response.Data);
        } else {
          pendingRequest.reject(
            new Error(
              response.Data?.error ?? `Unexpected status: ${response.Status}`,
            ),
          );
        }

        this.pendingRequests.delete(response.RequestId);
        clearTimeout(pendingRequest.timer);
      } catch (error) {
        console.error('MuterApi JSON Parse Error:', error);
        console.error('Problematic line:', line);
      }
    });

    // Capture C# Errors (Console.Error.WriteLine in C#)
    this.muterApiProcess.stderr.on('data', (data) => {
      console.error(`MuterApi Log: ${data.toString()}`);
    });

    // Handle unexpected process exit
    this.muterApiProcess.on('exit', (code) => {
      console.error(`MuterApi process exited with code ${code}`);

      this.pendingRequests.forEach((pendingRequest) => {
        clearTimeout(pendingRequest.timer);
        pendingRequest.reject(new Error('MuterApi exited'));
      });

      this.pendingRequests.clear();
    });
  }

  private async sendCommand(action: string, args?: Record<string, string>) {
    const requestId = randomUUID();

    return new Promise((resolve, reject) => {
      const command: MuterApiCommand = {
        RequestId: requestId,
        Action: action,
        Args: args,
      };

      const timer = setTimeout(() => {
        this.pendingRequests.delete(requestId);

        reject(
          new Error(`Timeout: RequestId: ${requestId}, Action: ${action}`),
        );
      }, 5000);

      this.pendingRequests.set(requestId, {
        resolve,
        reject,
        timer,
      });

      this.muterApiProcess.stdin.write(`${JSON.stringify(command)}\n`);
    });
  }

  async getActiveProcess(): Promise<MuterApiActiveProcessData> {
    const response = (await this.sendCommand(
      'GET_ACTIVE_PROCESS',
    )) as MuterApiActiveProcessData;

    return response;
  }

  async getProcessesList(): Promise<ProcessesMap> {
    const muterApiResponse = (await this.sendCommand(
      'GET_PROCESSES_LIST',
    )) as MuterApiProcessesListData;

    const processes: ProcessesMap = {};

    muterApiResponse.processes.forEach((process) => {
      const mappedProcess: Process = {
        pid: process.Id,
        processName: process.ProcessName,
        mainWindowTitle: process.MainWindowTitle,
        product: process.Product,
        icon: process.Icon,
        muted: process.Muted,
        volume: process.Volume,
      };

      processes[process.ProcessName] = mappedProcess;
    });

    return processes;
  }

  async muteProcess(processName: string): Promise<void> {
    await this.sendCommand('MUTE_PROCESS', { processName });
  }

  dispose(): void {
    this.muterApiProcess.kill();
  }
}
