import { useEffect, useState } from 'react';

import { Box, Button, Grid, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { FilterParamData } from '../../../types/UserAuthTypes';

type FilterFormParams = {
  HandleFilter: (params: FilterParamData) => void;
};

const Filter = ({ HandleFilter }: FilterFormParams) => {
  const initialValue = {
    name: '',
    username: '',
    role: '',
    right: '',
    userActive: 'All',
    roleActive: 'All',
  };

  const [formValues, setFormValues] = useState<FilterParamData>(initialValue);

  const handleChange = (event: { target: { name: string; value: string }; preventDefault: () => void }) => {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));
  };

  useEffect(() => {
    HandleFilter(formValues);
  }, [HandleFilter, formValues]);

  const renderActiveFilter = (label: string, name: 'userActive' | 'roleActive', value: string) => (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography variant="caption" sx={{ display: 'block', lineHeight: 1.2, mb: 0.5 }}>
        {label}
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_event, newValue: string | null) => {
          if (newValue !== null) {
            setFormValues((previousValues) => ({ ...previousValues, [name]: newValue }));
          }
        }}
        aria-label={label}
        size="small"
        sx={{ width: '100%', '& .MuiToggleButton-root': { flex: 1, minWidth: 0, px: 0.5, py: 0.25, fontSize: 11 } }}
      >
        <ToggleButton name={name} value="all">
          All
        </ToggleButton>
        <ToggleButton name={name} value="yes">
          Yes
        </ToggleButton>
        <ToggleButton name={name} value="no">
          No
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );

  const itemSize = { xs: 6, md: 4, lg: 2 } as const;

  return (
    <Box sx={{ borderTopLeftRadius: 3, borderTopRightRadius: 3, p: 2, bgcolor: '#1976d270' }}>
      <Grid container spacing={1}>
        <Typography variant="body1" sx={{ mb: 1, marginTop: 1 }}>
          Filter
        </Typography>
        <Grid size={itemSize}>
          <TextField
            label="Name"
            name="name"
            value={formValues.name}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
          />
        </Grid>
        <Grid size={itemSize}>
          <TextField
            label="Username"
            name="username"
            value={formValues.username}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
          />
        </Grid>
        <Grid size={itemSize}>
          <TextField
            label="Role"
            name="role"
            value={formValues.role}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
          />
        </Grid>
        <Grid size={itemSize}>
          <TextField
            label="Right"
            name="right"
            value={formValues.right}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
          />
        </Grid>
        <Grid size={itemSize}>
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            {renderActiveFilter('Active Users', 'userActive', formValues.userActive)}
            {renderActiveFilter('Active Roles', 'roleActive', formValues.roleActive)}
          </Box>
        </Grid>
        <Grid size={1}>
          <Button variant="contained" size="small" onClick={() => setFormValues(initialValue)} sx={{ margin: 1 }}>
            Reset
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filter;
