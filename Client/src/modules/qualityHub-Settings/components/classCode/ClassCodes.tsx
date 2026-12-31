import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Grid, LinearProgress } from '@mui/material';

import classCodeServices from '../../services/classCodeServices';
import ClassCodeList from './ClassCodeList';

import { useNotificationSet } from '../../../../contexts/NotificationContext';

import { ClassCode, ClassCodeData } from '../../../../types/QualityHubTypes';
import ClassCodeForm from './ClassCodeForm';

const ClassCodes = () => {
  const [showClassCodeForm, setShowClassCodeForm] = useState<{ show: boolean; formType: 'ADD' | 'EDIT' }>({
    show: false,
    formType: 'ADD',
  });
  const [selectedClassCode, setSelectedClassCode] = useState<ClassCode | null>(null);

  const setNotification = useNotificationSet();

  // Query implementation
  const queryClient = useQueryClient();

  // Add New classCode
  const newClassCodeMutation = useMutation({
    mutationFn: classCodeServices.createClassCode,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['classCodes'] });
        setNotification({ message: 'ClassCode added successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Edit ClassCode
  const editClassCodeMutation = useMutation({
    mutationFn: classCodeServices.editClassCode,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['classCodes'] });
        setNotification({ message: 'ClassCode updated successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Get ClassCode List
  const classCodeResults = useQuery({
    queryKey: ['classCodes'],
    queryFn: classCodeServices.getClassCode,
    ...{ refetchOnWindowFocus: false },
  });

  const classCodes: ClassCode[] = classCodeResults.data || [];

  const handleClassCodeFormSubmit = (newUserData: ClassCodeData) => {
    if (showClassCodeForm.formType === 'ADD') {
      newClassCodeMutation.mutate(newUserData);
    }

    if (showClassCodeForm.formType === 'EDIT') {
      editClassCodeMutation.mutate(newUserData);
    }
  };
  return (
    <Grid container spacing={2} sx={{ flexDirection: 'column' }}>
      <Grid>
        {classCodeResults.isLoading && <LinearProgress sx={{ margin: 1 }} />}
        {showClassCodeForm.show && (
          <ClassCodeForm
            classCodeData={selectedClassCode}
            formType={showClassCodeForm.formType}
            submitHandler={handleClassCodeFormSubmit}
            displayClassCodeForm={setShowClassCodeForm}
          />
        )}
      </Grid>
      <Grid>
        {classCodeResults.data && (
          <ClassCodeList
            classCodes={classCodes}
            selectClassCode={setSelectedClassCode}
            displayClassCodeForm={setShowClassCodeForm}
          />
        )}
      </Grid>
    </Grid>
  );
};

export default ClassCodes;
