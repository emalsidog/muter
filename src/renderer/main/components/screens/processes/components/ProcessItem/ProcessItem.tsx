import { Box, ListItemText, Stack, Typography } from '@mui/material';

import ProcessIcon from 'renderer/common/components/ProcessIcon/ProcessIcon';

import { getProcessTitle } from 'common/util/get-process-title.util';

import { Props } from './ProcessItem.types';

function ProcessItem({ process }: Props) {
  const getPrimaryTitle = () => {
    return (
      <Box display="flex" alignItems="center" gap="8px">
        <Typography>{getProcessTitle(process)}</Typography>

        {process.muted ? (
          <Typography fontWeight="bold" variant="subtitle2" color="primary">
            (muted)
          </Typography>
        ) : null}
      </Box>
    );
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      py={0.5}
    >
      <ProcessIcon base64={process.icon} alt={process.processName} />

      <ListItemText
        primary={getPrimaryTitle()}
        sx={{ ml: '12px' }}
        slotProps={{
          primary: {
            fontSize: '16px',
          },
        }}
      />
    </Stack>
  );
}

export default ProcessItem;
