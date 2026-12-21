export const getAppCurrentVersion = () => {
  const channel = APP_VERSION.split('-')[1]?.split('.')[0] ?? 'stable';
  return `${channel} ${APP_VERSION}`;
};
