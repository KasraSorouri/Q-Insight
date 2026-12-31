import { useEffect, useState } from 'react';

import { TextField, Box, Typography, FormControlLabel, Checkbox, Button, Paper, Grid } from '@mui/material';

import { ProductGroup, NewProductGrp } from '../../../../types/QualityHubTypes';

interface FormData {
  id: number | string;
  groupName: string;
  groupCode: string;
  active: boolean;
}

type ProductGrpFormProps = {
  productGrpData: ProductGroup | null;
  formType: 'ADD' | 'EDIT';
  submitHandler: (productGrp: NewProductGrp | NewProductGrp) => void;
  displayProductGrpForm: ({ show, formType }: { show: boolean; formType: 'ADD' | 'EDIT' }) => void;
};

const ProductGrpForm = ({ productGrpData, formType, submitHandler, displayProductGrpForm }: ProductGrpFormProps) => {
  const formTitle = formType === 'ADD' ? 'Add New ProductGrp' : 'Edit ProductGrp';
  const submitTitle = formType === 'ADD' ? 'Add ProductGrp' : 'Update ProductGrp';

  const initialFormData: FormData = {
    id: productGrpData ? productGrpData.id : '',
    groupName: productGrpData ? productGrpData.groupName : '',
    groupCode: productGrpData ? productGrpData.groupCode : '',
    active: productGrpData ? productGrpData.active : false,
  };

  const [formValues, setFormValues] = useState<FormData>(initialFormData);

  useEffect(() => {
    const formData: FormData = {
      id: productGrpData ? productGrpData.id : '',
      groupName: productGrpData ? productGrpData.groupName : '',
      groupCode: productGrpData ? productGrpData.groupCode : '',
      active: productGrpData ? productGrpData.active : false,
    };
    setFormValues(formData);
  }, [formType, productGrpData]);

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
    const newProductGrp: NewProductGrp = {
      id: typeof formValues.id === 'number' ? formValues.id : 0,
      groupName: formValues.groupName,
      groupCode: formValues.groupCode,
      active: formValues.active,
    };
    submitHandler(newProductGrp);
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
          onClick={() => displayProductGrpForm({ show: false, formType: 'ADD' })}
          sx={{ marginRight: 1, bgcolor: '#398adb' }}
        >
          close
        </Button>
      </Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', margin: 2, padding: 1, flexDirection: 'row', alignItems: 'flex-start' }}>
          <Grid container sx={{ flexDirection: 'row' }}>
            <TextField
              label="Group Name"
              name="groupName"
              value={formValues.groupName}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
              variant="outlined"
              size="small"
              required
              sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
            />
            <TextField
              label="Group Code"
              name="groupCode"
              value={formValues.groupCode}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
              variant="outlined"
              size="small"
              required
              sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
            />
            <FormControlLabel
              sx={{ marginLeft: 5 }}
              control={<Checkbox checked={formValues.active} onChange={handleChange} name="active" color="primary" />}
              label="Active"
            />
          </Grid>
          <Grid>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ marginLeft: 2, minWidth: '200px', width: 'auto' }}
            >
              {submitTitle}
            </Button>
          </Grid>
        </Box>
      </form>
    </Paper>
  );
};

export default ProductGrpForm;
