import { useEffect, useState } from 'react';

import { TextField, Box, Typography, FormControlLabel, Checkbox, Button, Paper, Grid, Stack } from '@mui/material';

import { WorkShift, WorkShiftData } from '../../../../types/QualityHubTypes';

interface FormData {
  id: string | number;
  shiftName: string;
  shiftCode: string;
  active: boolean;
}

type ShiftFormProps = {
  shiftData: WorkShift | null;
  formType: 'ADD' | 'EDIT';
  submitHandler: (shift: WorkShiftData) => void;
  displayShiftForm: ({ show, formType }: { show: boolean; formType: 'ADD' | 'EDIT' }) => void;
};

const ShiftForm = ({ shiftData, formType, submitHandler, displayShiftForm }: ShiftFormProps) => {
  const formTitle = formType === 'ADD' ? 'Add Shift' : 'Edit Shift';
  const submitTitle = formType === 'ADD' ? 'Add Shift' : 'Update Shift';

  const initialFormData: FormData = {
    id: shiftData ? shiftData.id : '',
    shiftName: shiftData ? shiftData.shiftName : '',
    shiftCode: shiftData ? shiftData.shiftCode : '',
    active: shiftData ? shiftData.active : false,
  };

  const [formValues, setFormValues] = useState<FormData>(initialFormData);

  useEffect(() => {
    const formData: FormData = {
      id: shiftData ? shiftData.id : '',
      shiftName: shiftData ? shiftData.shiftName : '',
      shiftCode: shiftData ? shiftData.shiftCode : '',
      active: shiftData ? shiftData.active : false,
    };
    setFormValues(formData);
  }, [formType, shiftData]);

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
    const newShift: WorkShiftData = {
      id: typeof formValues.id === 'number' ? formValues.id : 0,
      shiftName: formValues.shiftName,
      shiftCode: formValues.shiftCode,
      active: formValues.active,
    };
    submitHandler(newShift);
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
         onClick={() => displayShiftForm({ show: false, formType: 'ADD' })}
          sx={{ marginRight: 1, bgcolor: '#398adb' }}
         >
          close
        </Button>
      </Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', margin: 2, padding: 1, flexDirection: 'row', alignItems: 'flex-start' }}>
          <Stack  sx={{ flexDirection: 'row' }}>
              <TextField
                label="Shift Name"
                name="shiftName"
                value={formValues.shiftName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2, width: '50%' }, margin: 'dense' }}
              />
              <TextField
                label="Shift Code"
                name="shiftCode"
                value={formValues.shiftCode}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2, width: '30%' }, margin: 'dense' }}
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

export default ShiftForm;
