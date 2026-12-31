import { useEffect, useState } from 'react';

import { TextField, Box, Typography, FormControlLabel, Checkbox, Button, Paper, Grid, Stack } from '@mui/material';

import { ClassCode, ClassCodeData } from '../../../../types/QualityHubTypes';

interface FormData {
  id: string | number;
  className: string;
  classCode: string;
  classDesc: string;
  active: boolean;
}

type ClassCodeFormProps = {
  classCodeData: ClassCode | null;
  formType: 'ADD' | 'EDIT';
  submitHandler: (classCode: ClassCodeData) => void;
  displayClassCodeForm: ({ show, formType }: { show: boolean; formType: 'ADD' | 'EDIT' }) => void;
};

const ClassCodeForm = ({ classCodeData, formType, submitHandler, displayClassCodeForm }: ClassCodeFormProps) => {
  const formTitle = formType === 'ADD' ? 'Add New Code' : 'Edit Code';
  const submitTitle = formType === 'ADD' ? 'Add' : 'Update';

  const initialFormData: FormData = {
    id: classCodeData ? classCodeData.id : '',
    className: classCodeData ? classCodeData.className : '',
    classCode: classCodeData ? classCodeData.classCode : '',
    classDesc: classCodeData ? classCodeData.classDesc : '',
    active: classCodeData ? classCodeData.active : false,
  };

  const [formValues, setFormValues] = useState<FormData>(initialFormData);

  useEffect(() => {
    const formData: FormData = {
      id: classCodeData ? classCodeData.id : '',
      className: classCodeData ? classCodeData.className : '',
      classCode: classCodeData ? classCodeData.classCode : '',
      classDesc: classCodeData ? classCodeData.classDesc : '',
      active: classCodeData ? classCodeData.active : false,
    };
    setFormValues(formData);
  }, [formType, classCodeData]);

  const handleChange = (event: { target: { name: string; value: unknown; checked: boolean } }) => {
    const { name, value, checked } = event.target;
    const newValue = name === 'active' ? checked : value;

    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      [name]: newValue,
    }));
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    const newClassCode: ClassCodeData = {
      id: typeof formValues.id === 'number' ? formValues.id : 0,
      className: formValues.className,
      classCode: formValues.classCode,
      classDesc: formValues.classDesc,
      active: formValues.active,
    };
    submitHandler(newClassCode);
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
        onClick={() => displayClassCodeForm({ show: false, formType: 'ADD' })}
        sx={{ marginRight: 1, bgcolor: '#398adb' }}
        >
          close
        </Button>
      </Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', margin: 2, padding: 1, flexDirection: 'row', alignItems: 'flex-start' }}>
            <Stack sx={{ flexDirection: 'row' }}>
              <TextField
                label="Class Name"
                name="className"
                value={formValues.className}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2, width: '20%' }, margin: 'dense' }}
              />
              <TextField
                label="Code"
                name="classCode"
                value={formValues.classCode}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2, width: '10%' }, margin: 'dense' }}
              />
              <TextField
                label="Description"
                name="classDesc"
                value={formValues.classDesc}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2, width: '55%' }, margin: 'dense' }}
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

export default ClassCodeForm;
