import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Grid, LinearProgress } from '@mui/material';

import machineServices from '../../services/machineServices';
import MachineList from './MachineList';

import { useNotificationSet } from '../../../../contexts/NotificationContext';

import { Machine, MachineData } from '../../../../types/QualityHubTypes';
import MachineForm from './MachineForm';

const Machines = () => {
  const [showMachineForm, setShowMachineForm] = useState<{ show: boolean; formType: 'ADD' | 'EDIT' }>({
    show: false,
    formType: 'ADD',
  });
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  const setNotification = useNotificationSet();

  // Query implementation
  const queryClient = useQueryClient();

  // Add New machine
  const newMachineMutation = useMutation({
    mutationFn: machineServices.createMachine,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['machines'] });
        setNotification({ message: 'Machine added successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Edit Machine
  const editMachineMutation = useMutation({
    mutationFn: machineServices.editMachine,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['machines'] });
        setNotification({ message: 'Machine updated successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Get Machine List
  const machineResults = useQuery({
    queryKey: ['machines'],
    queryFn: machineServices.getMachine,
    ...{ refetchOnWindowFocus: false },
  });

  const machines: Machine[] = machineResults.data || [];

  const handleMachineFormSubmit = (newUserData: MachineData) => {
    if (showMachineForm.formType === 'ADD') {
      newMachineMutation.mutate(newUserData);
    }

    if (showMachineForm.formType === 'EDIT') {
      editMachineMutation.mutate(newUserData);
    }
  };
  return (
    <Grid container spacing={2} sx={{ flexDirection: 'column' }}>
      <Grid>
        {machineResults.isLoading && <LinearProgress sx={{ margin: 1 }} />}
        {showMachineForm.show && (
          <MachineForm
            machineData={selectedMachine}
            formType={showMachineForm.formType}
            submitHandler={handleMachineFormSubmit}
            displayMachineForm={setShowMachineForm}
          />
        )}
      </Grid>
      <Grid>
        {machineResults.data && (
          <MachineList machines={machines} selectMachine={setSelectedMachine} displayMachineForm={setShowMachineForm} />
        )}
      </Grid>
    </Grid>
  );
};

export default Machines;
