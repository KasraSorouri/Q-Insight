import React, { useState } from 'react';
import { TextField, Select, MenuItem, FormControl, InputLabel, SelectChangeEvent, Button, Stack } from '@mui/material';
import { Claim, ClaimStatus } from '../../../../types/QualityHubTypes';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import claimServices from '../../services/claimServices';

interface MaterialFormData {
  user: string;
  date: Dayjs;
  status: ClaimStatus;
  referenceType?: string;
  reference?: string;
  description?: string;
}

interface FormProps {
  materialId: number;
  onSubmit: (formData: MaterialFormData) => void;
}

const ClaimStatusUpdateForm = ({ materialId, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState<MaterialFormData>({
    user: '',
    date: dayjs(new Date()),
    referenceType: '',
    reference: '',
    description: '',
    status: ClaimStatus.PENDING,
  });

  // Status options for combo box
  const statusOptions = ['PENDING', 'ACCEPTED', 'DENIED'];

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const timeHandler = (value: Dayjs | null) => {
    if (value) {
      setFormData((prevState) => ({
        ...prevState,
        date: value,
      }));
    }
  };

  const handleSelectChange = (event: SelectChangeEvent<ClaimStatus>) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const updateStatus = () => {
    const newClaimData: Claim = {
      dismantledMaterialId: materialId,
      date: new Date(formData.date.toISOString()),
      claimStatus: formData.status,
      referenceType: formData.referenceType,
      reference: formData.reference,
      description: formData.description,
    };
    claimServices.editClaimStatus(materialId, newClaimData);
    onSubmit(formData);
  };

  return (
    <Stack direction={'row'} spacing={1} sx={{ marginTop: 2, gap: 1 }}>
      <TextField required name="user" label="User" size="small" value={formData.user} onChange={handleInputChange} />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateTimePicker
          name="date"
          label="Date"
          value={formData.date}
          onChange={(newValue: Dayjs | null) => timeHandler(newValue)}
          slotProps={{ textField: { size: 'small', sx: { width: '150px', minWidth: '150px' } } }}
          disableFuture
          format="YYYY.MM.DD"
          maxDate={dayjs(new Date())}
          views={['year', 'month', 'day']}
        />
      </LocalizationProvider>
      <TextField
        name="referenceType"
        label="Reference Type"
        size="small"
        value={formData.referenceType}
        onChange={handleInputChange}
      />
      <TextField
        name="reference"
        label="Reference"
        size="small"
        value={formData.reference}
        onChange={handleInputChange}
      />
      <TextField
        name="description"
        label="Description"
        size="small"
        sx={{ width: '40%', minWidth: '200px' }}
        value={formData.description}
        onChange={handleInputChange}
      />
      <FormControl>
        <Stack direction={'row'}>
          <InputLabel>Status</InputLabel>
          <Select
            name="status"
            value={formData.status}
            label="Status"
            size="small"
            sx={{ height: '40px' }}
            onChange={handleSelectChange}
          >
            {statusOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ marginLeft: 2, height: '40px' }}
            onClick={updateStatus}
          >
            Update
          </Button>
        </Stack>
      </FormControl>
    </Stack>
  );
};

export default ClaimStatusUpdateForm;
