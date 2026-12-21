import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';

export const LINKS = [
  {
    title: 'Report a bug',
    description: 'Opens a new issue with your version filled in.', // TODO: Where to open issues?
    link: '_blank',
    icon: BugReportOutlinedIcon,
  },
  {
    title: "What's new",
    description: 'Changes in each version.',
    link: 'https://github.com/emalsidog/muter/releases',
    icon: AccessTimeOutlinedIcon,
  },
  {
    title: 'Source code',
    description: 'View Muter on GitHub.',
    link: 'https://github.com/emalsidog/muter',
    icon: CodeOutlinedIcon,
  },
];
