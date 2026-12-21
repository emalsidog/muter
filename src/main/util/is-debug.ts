import { app } from 'electron';

export const isDebug = () => !app.isPackaged;
