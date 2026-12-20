import { Process } from 'common/types';

export const getProcessTitle = (process: Process) => {
  const { mainWindowTitle, processName, product } = process;
  return mainWindowTitle || product || processName;
};
