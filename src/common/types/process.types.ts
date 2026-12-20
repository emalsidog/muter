export interface Process {
  pid: number;
  processName: string;
  mainWindowTitle: string;
  product: string;
  muted: boolean;
  icon: string;
  volume: number;
}

export type ProcessesMap = Record<string, Process>;
