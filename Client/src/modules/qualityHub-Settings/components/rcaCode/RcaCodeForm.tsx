import { useEffect, useState } from 'react';

import { TextField, Box, Typography, FormControlLabel, Checkbox, Button, Paper, Grid, Stack } from '@mui/material';

import { RcaCode, RcaCodeData } from '../../../../types/QualityHubTypes';

interface FormData {
  id: string | number;
  rcaCode: string;
  rcaDesc: string;
  active: boolean;
}

type RcaCodeFormProps = {
  rcaCodeData: RcaCode | null;
  formType: 'ADD' | 'EDIT';
  submitHandler: (rcaCode: RcaCodeData) => void;
  displayRcaCodeForm: ({ show, formType }: { show: boolean; formType: 'ADD' | 'EDIT' }) => void;
};

const RcaCodeForm = ({ rcaCodeData, formType, submitHandler, displayRcaCodeForm }: RcaCodeFormProps) => {
  const formTitle = formType === 'ADD' ? 'Add New Code' : 'Edit Code';
  const submitTitle = formType === 'ADD' ? 'Add Code' : 'Update Code';

  const initialFormData: FormData = {
    id: rcaCodeData ? rcaCodeData.id : '',
    rcaCode: rcaCodeData ? rcaCodeData.rcaCode : '',
    rcaDesc: rcaCodeData ? rcaCodeData.rcaDesc : '',
    active: rcaCodeData ? rcaCodeData.active : false,
  };

  const [formValues, setFormValues] = useState<FormData>(initialFormData);

  useEffect(() => {
    const formData: FormData = {
      id: rcaCodeData ? rcaCodeData.id : '',
      rcaCode: rcaCodeData ? rcaCodeData.rcaCode : '',
      rcaDesc: rcaCodeData ? rcaCodeData.rcaDesc : '',
      active: rcaCodeData ? rcaCodeData.active : false,
    };
    setFormValues(formData);
  }, [formType, rcaCodeData]);

  const handleChange = (event: { target: { name: string; value: unknown; checked: boolean } }) => {
    const { name, value, checked } = event.target;
    const newValue = name === 'active' || name === 'traceable' ? checked : value;

    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      [name]: newValue,
    }));
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    const newRcaCode: RcaCodeData = {
      id: typeof formValues.id === 'number' ? formValues.id : 0,
      rcaCode: formValues.rcaCode,
      rcaDesc: formValues.rcaDesc,
      active: formValues.active,
    };
    submitHandler(newRcaCode);
  };

  return (
    <Paper elevation={5} sx={{ borderRadius: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#1976D2' }}>
        <Typography variant="h6" sx={{ marginLeft: 2 }}>
          {formTitle}
        </Typography>
        <Button
          variant="contained"
          size="small"
          onClick={() => displayRcaCodeForm({ show: false, formType: 'ADD' })}
          sx={{ marginRight: 1, bgcolor: '#398adb' }}
        >
          close
        </Button>
      </Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', margin: 2, padding: 1, flexDirection: 'row', alignItems: 'flex-start' }}>
          <Stack sx={{ flexDirection: 'row' }}>
            <TextField
              label="RCA Code"
              name="rcaCode"
              value={formValues.rcaCode}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
              variant="outlined"
              size="small"
              required
              sx={{ ...{ marginLeft: 2, width: '15%' }, margin: 'dense' }}
            />
            <TextField
              label="Description"
              name="rcaDesc"
              value={formValues.rcaDesc}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
              variant="outlined"
              size="small"
              required
              sx={{ ...{ marginLeft: 2, width: '65%' }, margin: 'dense' }}
            />
            <FormControlLabel
              sx={{ marginLeft: 2 }}
              control={<Checkbox checked={formValues.active} onChange={handleChange} name="active" color="primary" />}
              label="Active"
            />
          </Stack>
          <Grid>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ marginLeft: 1, minWidth: '120px', width: 'auto' }}
            >
              {submitTitle}
            </Button>
          </Grid>
        </Box>
      </form>
    </Paper>
  );
};

export default RcaCodeForm;
