// resolve-html-path.ts
import path from 'path';
import { pathToFileURL } from 'url';

export const resolveHtmlPath = (htmlFileName: string) => {
  const devServerUrl = process.env.ELECTRON_RENDERER_URL;

  if (devServerUrl) {
    return `${devServerUrl}/${htmlFileName}`;
  }

  return pathToFileURL(path.join(__dirname, '../renderer', htmlFileName)).href;
};
