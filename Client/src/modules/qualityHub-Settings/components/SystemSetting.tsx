import { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { Grid, Paper, Box, Typography, Button, List, ListItem, ListItemText, Divider } from '@mui/material';

import NokGrps from './nokGroup/NokGrps';
import NokCodes from './nokCode/NokCodes';
import RcaCodes from './rcaCode/RcaCodes';
import Station from './station/Stations';
import Machines from './machine/Machines';
import WorkShifts from './workShift/WorkShifts';
import ClassCodes from './classCode/ClassCodes';

const SystemSetting = () => {
  const navigate = useNavigate();

  type ShowListForm =
    'NOK-CODE' | 'NOK-GRP' | 'RCA-CODE' | 'CLASS-CODE' | 'STATION' | 'DEVICE-TOOLS' | 'SHIFT' | 'NONE';

  const [showListForm, setShowListForm] = useState<ShowListForm>('NONE');

  return (
    <Paper
      sx={{
        marginTop: 1,
        border: 'solid',
        borderRadius: 2,
        borderColor: '#1976d270',
        width: '99.7%',
        height: '88vh',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          ...{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#1976d270' },
          borderRadius: 2,
        }}
      >
        <Grid
          container
          color={'white'}
          sx={{ bgcolor: '#1976d2d9', justifyContent: 'space-between', flexDirection: 'row' }}
        >
          <Typography sx={{ margin: 1 }}>SYSTEM SETTINGS</Typography>
          <Button onClick={() => navigate('/quality-setting')} variant="contained" sx={{ height: '39px' }}>
            close
          </Button>
        </Grid>
      </Box>
      <Grid container sx={{ ...{ display: 'flex' }, flexDirection: 'row' }}>
        <Grid
          color={'white'}
          sx={{
            ...{ p: 2, width: '180x', bgcolor: '#E5E7E9', flexDirection: 'column', height: '100vh' },
            borderColor: '#1976d270',
            borderRadius: ['2px', '2px', '2px', '2px'],
          }}
        >
          <List>
            <ListItem onClick={() => setShowListForm('NOK-CODE')}>
              <ListItemText primary="NOK Code" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('NOK-GRP')}>
              <ListItemText primary="NOK Groups" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('RCA-CODE')}>
              <ListItemText primary="RCA Code" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('CLASS-CODE')}>
              <ListItemText primary="Defect Classification" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('STATION')}>
              <ListItemText primary="Stations" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('DEVICE-TOOLS')}>
              <ListItemText primary="Device / Tools" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem onClick={() => setShowListForm('SHIFT')}>
              <ListItemText primary="Shifs" sx={{ color: 'black' }} />
            </ListItem>
          </List>
        </Grid>
        <Grid size={{ xs: 10 }}>
          <Box>
            {showListForm === 'NOK-CODE' && <NokCodes />}
            {showListForm === 'NOK-GRP' && <NokGrps />}
            {showListForm === 'RCA-CODE' && <RcaCodes />}
            {showListForm === 'CLASS-CODE' && <ClassCodes />}
            {showListForm === 'STATION' && <Station />}
            {showListForm === 'DEVICE-TOOLS' && <Machines />}
            {showListForm === 'SHIFT' && <WorkShifts />}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default SystemSetting;
