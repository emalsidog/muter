import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import { List, Toolbar } from '@mui/material';

import { Channels } from 'main/ipc/ipc.types';
import { ipcRenderer } from 'renderer/ipc-renderer';

import { useUpdateVersion } from 'renderer/main/hooks/use-update-version.hook';

import { Drawer } from './Sidebar.styled';
import SidebarItem from './components/SidebarItem/SidebarItem';

import { NAV_ITEMS } from './Sidebar.constants';

function Sidebar() {
  const updateVersion = useUpdateVersion();
  const location = useLocation();
  const navigate = useNavigate();

  const [open, set$open] = useState(false);

  const onSidebarItemClick = (path: string) => {
    if (path === '_menu') {
      set$open(!open);
      return;
    }

    navigate(path);
  };

  return (
    <Drawer variant="permanent" open={open}>
      <Toolbar />
      <List>
        {NAV_ITEMS.map((navItem) => {
          const { link, title } = navItem;
          const Icon = navItem.icon;

          return (
            <SidebarItem
              displayText={open}
              title={title}
              link={link}
              key={link}
              selected={location.pathname === link}
              onClick={() => onSidebarItemClick(link)}
              Icon={<Icon />}
            />
          );
        })}
      </List>

      {updateVersion && (
        <List sx={{ marginTop: 'auto' }}>
          <SidebarItem
            displayText={open}
            title={`Update to ${updateVersion}`}
            link="_update"
            selected={false}
            onClick={() => ipcRenderer.send(Channels.INSTALL_UPDATE)}
            Icon={<SystemUpdateAltIcon color="primary" />}
          />
        </List>
      )}
    </Drawer>
  );
}

export default Sidebar;
