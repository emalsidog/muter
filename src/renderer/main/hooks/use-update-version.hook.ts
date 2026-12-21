import { useState, useEffect } from 'react';

import { Channels } from 'main/ipc/ipc.types';
import { ipcRenderer } from 'renderer/ipc-renderer';

export const useUpdateVersion = () => {
  const [updateVersion, set$updateVersion] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = ipcRenderer.on(
      Channels.UPDATE_READY,
      set$updateVersion,
    );

    ipcRenderer.invoke(Channels.GET_UPDATE_VERSION).then((version) => {
      if (version) {
        set$updateVersion(version);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return updateVersion;
};
