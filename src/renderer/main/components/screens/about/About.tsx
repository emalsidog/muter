import { Link } from 'react-router-dom';

import { Divider, Stack, Typography } from '@mui/material';
import ArrowOutwardOutlinedIcon from '@mui/icons-material/ArrowOutwardOutlined';

import Container from '../../Container/Container';
import PageHeading from '../../PageHeading/PageHeading';

import { LINKS } from './About.constants';

import logo from 'assets/icons/128x128.png';

function About() {
  const getAppCurrentVersion = () => {
    const channel = APP_VERSION.split('-')[1]?.split('.')[0] ?? 'stable';
    return `${channel} ${APP_VERSION}`;
  };

  return (
    <Stack flex={1} direction="column" gap="8px" sx={{ userSelect: 'none' }}>
      <PageHeading
        title="About"
        subtitle="Learn additional information or report a bug."
      />

      <Container>
        <Stack
          sx={{
            maxWidth: { xs: '100%', lg: '50%' },
            gap: '12px',
            mt: '20px',
            mx: 'auto',
            width: '100%',
          }}
        >
          <Stack direction="row" alignItems="center" gap="16px">
            <img src={logo} alt="Muter" width={72} height={72} />

            <Stack gap="4px">
              <Typography variant="h5">Muter</Typography>

              <Typography color="textSecondary" variant="body2">
                {getAppCurrentVersion()}
              </Typography>
            </Stack>
          </Stack>

          <Divider sx={{ my: '12px' }} />

          <Stack gap="12px">
            {LINKS.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  style={{ all: 'unset', cursor: 'pointer' }}
                  to={link.link}
                  target="_blank"
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Stack direction="row" alignItems="center" gap="16px">
                      <Icon />

                      <Stack>
                        <Typography>{link.title}</Typography>
                        <Typography variant="caption" color="textSecondary">
                          {link.description}
                        </Typography>
                      </Stack>
                    </Stack>

                    <ArrowOutwardOutlinedIcon
                      fontSize="small"
                      sx={{ color: (theme) => theme.palette.text.secondary }}
                    />
                  </Stack>
                </Link>
              );
            })}
          </Stack>
        </Stack>
      </Container>
    </Stack>
  );
}

export default About;
