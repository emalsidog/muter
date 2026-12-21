import path from 'path';

export const getPreloadPath = () =>
  path.join(__dirname, '../preload/preload.js');
