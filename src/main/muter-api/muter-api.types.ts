export interface MuterApiCommand {
  RequestId: string;
  Action: string;
  Args?: Record<string, string>;
}

export interface MuterApiResponse {
  RequestId: string;
  Action: string;
  Status: string;
  Data: Record<string, string>;
}

export interface MuterApiProcess {
  Id: number;
  ProcessName: string;
  MainWindowTitle: string;
  Product: string;
  Icon: string;
  Muted: boolean;
  Volume: number;
}

export interface MuterApiActiveProcessData {
  processName: string;
}

export interface MuterApiProcessesListData {
  processes: MuterApiProcess[];
}

export interface Deferred<T = any> {
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
  timer: NodeJS.Timeout;
}
