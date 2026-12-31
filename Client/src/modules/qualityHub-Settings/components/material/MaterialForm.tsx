import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import {
  TextField,
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
  Button,
  Paper,
  Grid,
  Autocomplete,
  FilledTextFieldProps,
  OutlinedTextFieldProps,
  StandardTextFieldProps,
  TextFieldVariants,
  Stack,
} from '@mui/material';

import { Material, NewMaterial, Unit } from '../../../../types/QualityHubTypes';

interface FormData {
  id: string | number;
  itemShortName: string;
  itemLongName: string;
  itemCode: string;
  traceable: boolean;
  price?: number | null;
  unit?: string;
  active: boolean;
  newUnit: Unit | string | undefined;
}

type MaterialFormProps = {
  materialData: Material | null;
  formType: 'ADD' | 'EDIT';
  submitHandler: (material: NewMaterial) => void;
  displayMaterialForm: ({ show, formType }: { show: boolean; formType: 'ADD' | 'EDIT' }) => void;
};

const MaterialForm = ({ materialData, formType, submitHandler, displayMaterialForm }: MaterialFormProps) => {
  const formTitle = formType === 'ADD' ? 'Add New Material' : 'Edit Material';
  const submitTitle = formType === 'ADD' ? 'Add Material' : 'Update Material';

  const initialFormData: FormData = {
    id: materialData ? materialData.id : '',
    itemShortName: materialData ? materialData.itemShortName : '',
    itemLongName: materialData ? materialData.itemLongName : '',
    itemCode: materialData ? materialData.itemCode : '',
    traceable: materialData?.traceable ? materialData.traceable : false,
    price: materialData ? materialData.price : 0,
    unit: materialData ? materialData.unit : 'No',
    active: materialData ? materialData.active : false,
    newUnit: materialData ? materialData.unit : undefined,
  };

  const [formValues, setFormValues] = useState<FormData>(initialFormData);

  useEffect(() => {
    const formData: FormData = {
      id: materialData ? materialData.id : '',
      itemShortName: materialData ? materialData.itemShortName : '',
      itemLongName: materialData ? materialData.itemLongName : '',
      itemCode: materialData ? materialData.itemCode : '',
      traceable: materialData?.traceable ? materialData.traceable : false,
      price: materialData ? materialData.price : 0,
      unit: materialData ? materialData.unit : 'No',
      active: materialData ? materialData.active : false,
      newUnit: materialData ? materialData.unit : undefined,
    };
    setFormValues(formData);
  }, [formType, materialData]);

  const units: Unit[] = [
    { id: 1, unitName: 'No' },
    { id: 2, unitName: 'Set' },
    { id: 3, unitName: 'Kg' },
    { id: 4, unitName: 'gr' },
    { id: 5, unitName: 'm' },
    { id: 6, unitName: 'Litr' },
    { id: 7, unitName: 'cc' },
  ];

  const handleChange = (event: { target: { name: string; value: unknown; checked: boolean } }) => {
    const { name, value, checked } = event.target;
    const newValue = name === 'active' || name === 'traceable' ? checked : value;

    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      [name]: newValue,
    }));
  };

  const handleUnitChange = (newValue: string) => {
    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      ['unit']: newValue,
    }));
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    const newMaterial: NewMaterial = {
      id: typeof formValues.id === 'number' ? formValues.id : 0,
      itemShortName: formValues.itemShortName,
      itemLongName: formValues.itemLongName,
      itemCode: formValues.itemCode,
      traceable: formValues.traceable,
      price: formValues.price ? formValues.price : 0,
      unit: formValues.unit ? formValues.unit : 'No',
      active: formValues.active,
    };
    submitHandler(newMaterial);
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
          onClick={() => displayMaterialForm({ show: false, formType: 'ADD' })}
          sx={{ marginRight: 1, bgcolor: '#398adb' }}
        >
          close
        </Button>
      </Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', margin: 2, padding: 1, flexDirection: 'row', alignItems: 'flex-start' }}>
          <Grid container sx={{ flexDirection: 'column', gap: 2 }}>
            <Grid container sx={{ flexDirection: 'row' }}>
              <TextField
                label="Short Name"
                name="itemShortName"
                value={formValues.itemShortName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
              />
              <TextField
                label="Long Name"
                name="itemLongName"
                value={formValues.itemLongName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
              />
              <TextField
                label="Item Code"
                name="itemCode"
                value={formValues.itemCode}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                required
                sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
              />
            </Grid>
            <Stack direction={'row'}>
              <TextField
                label="Price"
                name="price"
                value={formValues.price}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                variant="outlined"
                size="small"
                sx={{ ...{ marginLeft: 2 }, margin: 'dense' }}
              />
              <Autocomplete
                id="unit"
                sx={{ marginLeft: 2, width: '150px' }}
                size="small"
                aria-required
                options={units.map((u) => u.unitName)}
                defaultValue={'No'}
                //isOptionEqualToValue={
                //  (option: string, value: string) => option. === value.unitName
                //}
                value={formValues.unit}
                onChange={(_event, newValue) => newValue && handleUnitChange(newValue)}
                //getOptionLabel={(option: { unitName: string; }) => option}
                renderInput={(
                  params: JSX.IntrinsicAttributes & { variant?: TextFieldVariants | undefined } & Omit<
                      OutlinedTextFieldProps | FilledTextFieldProps | StandardTextFieldProps,
                      'variant'
                    >,
                ) => (
                  <TextField
                    {...params}
                    label="Unit"
                    placeholder="Add unit"
                    size="small"
                    sx={{ width: '180px', margin: '2' }}
                    required
                  />
                )}
              />
              <FormControlLabel
                sx={{ marginLeft: 5 }}
                control={
                  <Checkbox checked={formValues.traceable} onChange={handleChange} name="traceable" color="primary" />
                }
                label="Traceable"
              />
              <FormControlLabel
                sx={{ marginLeft: 5 }}
                control={<Checkbox checked={formValues.active} onChange={handleChange} name="active" color="primary" />}
                label="Active"
              />
            </Stack>
          </Grid>
          <Grid container sx={{ marginLeft: 2, flexDirection: 'column', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="contained" color="primary" sx={{ minWidth: '200px', width: 'auto' }}>
              {submitTitle}
            </Button>
          </Grid>
        </Box>
      </form>
    </Paper>
  );
};

export default MaterialForm;
