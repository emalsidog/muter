import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';

import { getAppCurrentVersion } from 'renderer/main/utils/get-app-current-version';

const GITHUB_REPO_URL = 'https://github.com/emalsidog/muter';

const appCurrentVersion = getAppCurrentVersion();

export const LINKS = [
  {
    title: 'Report a bug',
    description: 'Opens a new issue with your version filled in.',
    url: `${GITHUB_REPO_URL}/issues/new?title=Bug%20Report&body=**App%20Version:**%20${appCurrentVersion}`,
    icon: BugReportOutlinedIcon,
  },
  {
    title: "What's new",
    description: 'Changes in each version.',
    url: `${GITHUB_REPO_URL}/releases`,
    icon: AccessTimeOutlinedIcon,
  },
  {
    title: 'Source code',
    description: 'View Muter on GitHub.',
    url: `${GITHUB_REPO_URL}`,
    icon: CodeOutlinedIcon,
  },
];
