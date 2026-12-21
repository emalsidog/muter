import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Route, MemoryRouter as Router, Routes } from 'react-router-dom';

import AppSettingsProvider from 'renderer/common/contexts/app-settings/provider';
import AppStateProvider from './contexts/app-state/provider';

import Processes from './components/screens/processes/Processes';
import Settings from './components/screens/settings/Settings';
import Stats from './components/screens/stats/Stats';
import About from './components/screens/about/About';
import Layout from './components/Layout/Layout';

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
  typography: {
    fontFamily: 'Comfortaa, sans-serif',
  },
});

export default function App() {
  return (
    <AppSettingsProvider>
      <AppStateProvider>
        <ThemeProvider theme={theme}>
          <Router>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Processes />} />
                <Route path="settings" element={<Settings />} />
                <Route path="stats" element={<Stats />} />
                <Route path="about" element={<About />} />
              </Route>
            </Routes>
          </Router>
        </ThemeProvider>
      </AppStateProvider>
    </AppSettingsProvider>
  );
}
