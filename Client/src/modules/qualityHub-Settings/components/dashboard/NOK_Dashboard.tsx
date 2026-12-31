import { Grid } from '@mui/material';
import NokDetectDashboard from './NOK_Detect_Dashboard';
import NokAnalysedDashboard from './NOK_Analysed_Dashboard';
import Top_N_NOK_Dashbord from './Top_N_NOK_Dashbord';

const NokDashboard = () => {
  return (
    <Grid container spacing={2} sx={{ ...{ justifyContent: 'center', alignItems: 'flex-start' }, padding: 2 }}>
      <Grid size={{ xs: 12, sm: 8, md: 6 }}>
        <NokDetectDashboard />
      </Grid>
      <Grid size={{ xs: 12, sm: 8, md: 6 }}>
        <NokAnalysedDashboard />
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12 }}>
        <Top_N_NOK_Dashbord />
      </Grid>
    </Grid>
  );
};

export default NokDashboard;
