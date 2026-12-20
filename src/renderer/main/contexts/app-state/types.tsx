import { createContext } from 'react';

import type { ProcessesMap, StatsItem } from 'common/types';

interface AppState {
  processes: ProcessesMap;
  processesSearch: string;
  stats: Record<string, StatsItem>;
}

export interface IAppStateContext {
  appState: AppState;
  updateProcessesSearch: (newProcessesSearch: string) => void;
}

export const defaultValue: IAppStateContext = {
  appState: {
    stats: {},
    processes: {},
    processesSearch: '',
  },
  updateProcessesSearch: () => undefined,
};

export const AppStateContext = createContext<IAppStateContext>(defaultValue);
