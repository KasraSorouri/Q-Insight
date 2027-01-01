import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Autocomplete,
  Button,
  FilledTextFieldProps,
  FormControlLabel,
  Grid,
  OutlinedTextFieldProps,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  StandardTextFieldProps,
  TextField,
  TextFieldVariants,
} from '@mui/material';

import {
  Station,
  WorkShift,
  NokAnalyseData,
  NewNokAnalyseData,
  NokData,
  Rework,
  NewNokReworkData,
  ReworkStatus,
  NokDismantledMaterial,
  AffectedMaterial,
  DismantledMaterialData,
} from '../../../../types/QualityHubTypes';
import nokDetectServices from '../../services/nokDetectServices';
import NOK_Info from './NOK_Info';
import ReworkChooseList from './ReworkChooseList';
import NokDismantledMaterialForm from './NOK_DismantledMaterial';
import stationServices from '../../services/stationServices';
import workShiftServices from '../../services/workShiftServices';
import nokReworkServices from '../../services/nokReworkServices';

type NokFromProps = {
  nokId: number;
  formType: 'ADD' | 'EDIT' | 'VIEW';
  nokAnalyseData?: NokAnalyseData | NewNokAnalyseData | null;
  removeNok: (nok: null) => void;
};

type FormData = {
  id: number | undefined;
  materialCost?: number;
  operator: string;
  duration?: number | string;
  manPower?: number | string;
  reworkShift?: WorkShift | undefined;
  reworkStation: Station | undefined;
  reworkActions: number[];
  affectedRecipes?: number[];
  dismantledMaterials?: DismantledMaterialData[];
  note?: string;
  reworkStatus?: ReworkStatus;
};

const NokReworkForm = ({ nokId, formType, removeNok }: NokFromProps) => {
  const initFormValues: FormData = {
    id: undefined,
    operator: '',
    duration: '',
    manPower: '',
    reworkShift: undefined,
    reworkStation: undefined,
    note: '',
    reworkActions: [],
    reworkStatus: ReworkStatus.IN_PROGRESS,
  };

  const [formValues, setFormValues] = useState<FormData>(initFormValues);
  const [nok, setNok] = useState<NokData | null>(null);
  const [affectedMaterials, setAffectedMaterial] = useState<AffectedMaterial[] | never[]>([]);

  const [confirmation, setConfirmation] = useState<{ chooseReworks: boolean; dismantledMaterials: boolean }>({
    chooseReworks: false,
    dismantledMaterials: false,
  });

  const convertDismanltedMaterial = (dismantledMaterials: NokDismantledMaterial[]) => {
    const dismantledMaterialsData = dismantledMaterials?.map((dmMaterial) => {
      const data: DismantledMaterialData = {
        isSelected: true,
        index: dmMaterial.rwDismantledMaterialId,
        id: dmMaterial.id,
        rwDismantledMaterialId: dmMaterial.rwDismantledMaterialId,
        recipeCode: dmMaterial.recipeBom?.recipe.recipeCode,
        recipeDescription: dmMaterial.recipeDescription,
        material: dmMaterial.material,
        recipeBomId: dmMaterial.recipeBomId,
        recipeQty: dmMaterial.recipeBom?.qty || 0,
        suggestedDismantledQty: dmMaterial.rwDismantledMaterial?.dismantledQty,
        mandatoryRemove: dmMaterial.rwDismantledMaterial?.mandatoryRemove,
        reusable: dmMaterial.recipeBom?.reusable,
        actualDismantledQty: dmMaterial.actualDismantledQty ? dmMaterial.actualDismantledQty : 0,
        rwNote: dmMaterial.rwDismantledMaterial?.note,
        materialStatus: dmMaterial.materialStatus,
      };
      return data;
    });
    return dismantledMaterialsData;
  };

  useEffect(() => {
    const getInitData = async () => {
      const nokResult = await nokDetectServices.getNokDetectById(nokId);
      setNok(nokResult);
      const reworkResults = await nokReworkServices.getNokReworkByNokId(nokId);
      const newFormValue: FormData = {
        id: reworkResults.id || undefined,
        operator: reworkResults.reworkOperator,
        duration: reworkResults.reworkDuration,
        manPower: reworkResults.reworkManPower,
        reworkShift: reworkResults.reworkShift,
        reworkStation: reworkResults.reworkStation,
        note: reworkResults.reworkNote,
        reworkStatus: reworkResults.reworkStatus === 'COMPLETED' ? ReworkStatus.COMPLETED : ReworkStatus.IN_PROGRESS,
        reworkActions: reworkResults.reworkActionsId || [],
        dismantledMaterials: reworkResults.nokDismantleMaterials
          ? convertDismanltedMaterial(reworkResults.nokDismantleMaterials)
          : [],
      };

      setFormValues(newFormValue);
      setConfirmation({
        chooseReworks: (reworkResults.reworkActionsId && reworkResults.reworkActionsId.length > 0) || false,
        dismantledMaterials: true,
      });
    };
    getInitData();
  }, [nokId]);

  // get Station List
  const stationResults = useQuery({
    queryKey: ['stations'],
    queryFn: stationServices.getStation,
    ...{ refetchOnWindowFocus: false },
  });
  const stationList: Station[] = stationResults.data || [];

  // Get Work Shift List
  const workShiftResults = useQuery({
    queryKey: ['workShifts'],
    queryFn: workShiftServices.getShift,
    ...{ refetchOnWindowFocus: false },
  });
  const workShiftList: WorkShift[] = workShiftResults.data || [];

  // handle Changes
  const handleChange = (event: { target: { name: string; value: unknown; checked: boolean } }) => {
    const { name, value, checked } = event.target;
    const newValue = name === 'active' ? checked : value;

    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      [name]: newValue,
    }));
  };

  const handleAutoCompeletChange = (parameter: string, newValue: Station | WorkShift) => {
    setFormValues((prevValues: FormData) => ({
      ...prevValues,
      [`${parameter}`]: newValue,
    }));
  };

  //  Handle Status Change
  const handleStatusChange = (status: ReworkStatus) => {
    setFormValues({ ...formValues, reworkStatus: status });
  };

  // Handle Select Rework
  const handleSelectRework = (reworks: Rework[]) => {
    const affectedMaterials: AffectedMaterial[] = [];
    let affectedReciepies: number[] = [];
    const newNokReworks = reworks.map((rework) => {
      rework.affectedRecipes ? (affectedReciepies = affectedReciepies.concat(rework.affectedRecipes)) : null;
      if (rework.rwDismantledMaterials) {
        rework.rwDismantledMaterials.map((rwDisMaterial) => {
          const newMaterial: AffectedMaterial = {
            rwDismantledMaterialId: rwDisMaterial.id,
            recipeBomId: rwDisMaterial.recipeBom.id,
            material: rwDisMaterial.recipeBom.material,
            recipeQty: rwDisMaterial.recipeBom.qty,
            suggestedDismantledQty: rwDisMaterial.dismantledQty,
            mandatoryRemove: rwDisMaterial.mandatoryRemove,
            reusable: rwDisMaterial.recipeBom.reusable,
            rwNote: rwDisMaterial.note,
            recipeCode: rwDisMaterial.recipeBom.recipe.recipeCode,
            recipeBom: rwDisMaterial.recipeBom,
          };
          affectedMaterials.push(newMaterial);
        });
      }
      return rework.id;
    });
    setFormValues({ ...formValues, reworkActions: newNokReworks, affectedRecipes: [...new Set(affectedReciepies)] });
    setAffectedMaterial(affectedMaterials);
    setConfirmation({ ...confirmation, chooseReworks: true });
  };

  const handleDismantledMaterial = (dismantledMaterials: DismantledMaterialData[]) => {
    setFormValues({ ...formValues, dismantledMaterials: dismantledMaterials });
    setConfirmation({ ...confirmation, dismantledMaterials: true });
  };

  // set confirmation
  const handleConfirmChange = (form: string, value: boolean) => {
    const newConfirmation = { ...confirmation, [form]: value };
    setConfirmation(newConfirmation);
  };

  // enable Submit Button
  let disableSubmmit: boolean = true;
  if (formType === 'ADD') {
    disableSubmmit = !confirmation.chooseReworks || !confirmation.dismantledMaterials;
  } else {
    if (formType === 'EDIT') {
      disableSubmmit = false;
    }
  }
  const handleSaveRework = () => {
    //
    if (!formValues.reworkShift) {
      alert('Please select Shift');
      return;
    }
    if (!formValues.reworkStatus) {
      alert('Please select Rework Status' + '\n' + 'Does it need more rework or rework is complete?');
      return;
    }
    const newNokReworks: NewNokReworkData = {
      nokId: nokId,
      id: formValues.id,
      reworkActionsId: formValues.reworkActions,
      nokDismantleMaterials: formValues.dismantledMaterials,
      affectedRecipes: formValues.affectedRecipes ? formValues.affectedRecipes : [],
      reworkShift: formValues.reworkShift.id,
      reworkStation: formValues.reworkStation?.id,
      reworkOperator: formValues.operator,
      reworkDuration: formValues.duration,
      reworkManPower: formValues.manPower,
      reworkNote: formValues.note,
      reworkStatus: formValues.reworkStatus,
    };

    nokReworkServices.createNokRework(newNokReworks);
    removeNok(null);
  };

  if (!nok) {
    return <div>loading ....</div>;
  }

  return (
    <Paper sx={{ flexDirection: 'column', width: '100%' }}>
      <Grid container spacing={1} sx={{ flexDirection: 'row', width: '100%', gap: 2 }}>
        <Grid sx={{ background: '#9FEAF7' }} size={{ xs: 12 }}>
          <NOK_Info nokId={nokId} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={1}
            sx={{ width: '100%', alignItems: { lg: 'center' } }}
          >
            <Stack direction="column" spacing={1} sx={{ flex: 1, minWidth: 0 }}>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                <TextField
                  id="operator"
                  name="operator"
                  label="Operator"
                  disabled={formType === 'VIEW'}
                  sx={{ flex: '1 1 140px', minWidth: '120px' }}
                  value={formValues.operator}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                  size="small"
                  required
                />
                <TextField
                  id="duration"
                  name="duration"
                  label="Duration"
                  disabled={formType === 'VIEW'}
                  sx={{ flex: '0 1 100px', minWidth: '90px' }}
                  value={formValues.duration}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                  size="small"
                />
                <TextField
                  id="manPower"
                  name="manPower"
                  label="Man Power"
                  disabled={formType === 'VIEW'}
                  sx={{ flex: '0 1 110px', minWidth: '100px' }}
                  value={formValues.manPower}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                  size="small"
                />
                <Autocomplete
                  id="reworkShift"
                  sx={{ flex: '1 1 130px', minWidth: '120px' }}
                  size="small"
                  aria-required
                  disabled={formType === 'VIEW'}
                  clearIcon={false}
                  options={workShiftList}
                  isOptionEqualToValue={(option: WorkShift, value: WorkShift) => option.shiftName === value.shiftName}
                  value={formValues.reworkShift ? formValues.reworkShift : null}
                  onChange={(_event, newValue) => newValue && handleAutoCompeletChange('reworkShift', newValue)}
                  getOptionLabel={(option: { shiftName: string }) => option.shiftName}
                  renderInput={(
                    params: JSX.IntrinsicAttributes & { variant?: TextFieldVariants | undefined } & Omit<
                        OutlinedTextFieldProps | FilledTextFieldProps | StandardTextFieldProps,
                        'variant'
                      >,
                  ) => <TextField {...params} label="Shift" placeholder="Shift" size="small" required />}
                />
                <Autocomplete
                  id="reworkStation"
                  sx={{ flex: '1 1 170px', minWidth: '150px' }}
                  size="small"
                  aria-required
                  disabled={!(formType === 'ADD')}
                  clearIcon={false}
                  options={stationList}
                  isOptionEqualToValue={(option: Station, value: Station) => option.stationName === value.stationName}
                  value={formValues.reworkStation ? formValues.reworkStation : null}
                  onChange={(_event, newValue) => newValue && handleAutoCompeletChange('reworkStation', newValue)}
                  getOptionLabel={(option: { stationName: string }) => option.stationName}
                  renderInput={(
                    params: JSX.IntrinsicAttributes & { variant?: TextFieldVariants | undefined } & Omit<
                        OutlinedTextFieldProps | FilledTextFieldProps | StandardTextFieldProps,
                        'variant'
                      >,
                  ) => <TextField {...params} label="Station" placeholder="Add Station" size="small" />}
                />
              </Stack>
              <TextField
                id="note"
                name="note"
                label="Note"
                disabled={formType === 'VIEW'}
                fullWidth
                value={formValues.note}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleChange(event)}
                multiline
                size="small"
              />
            </Stack>
            <RadioGroup
              value={formValues.reworkStatus}
              onChange={(_event, value) => handleStatusChange(value as ReworkStatus)}
              aria-required
              sx={{ flexShrink: 0, ml: { lg: 1 } }}
            >
              <FormControlLabel
                value={ReworkStatus.IN_PROGRESS}
                checked={formValues.reworkStatus === 'IN_PROGRESS'}
                control={<Radio />}
                label="More Reworks is needed"
              />
              <FormControlLabel
                value={ReworkStatus.COMPLETED}
                checked={formValues.reworkStatus === 'COMPLETED'}
                control={<Radio />}
                label="Reworks are completed"
              />
            </RadioGroup>
            <Stack spacing={1} sx={{ flexShrink: 0 }}>
              <Button
                variant="contained"
                color="primary"
                sx={{ height: '30px', width: '70px' }}
                onClick={() => removeNok(null)}
              >
                {' '}
                Back
              </Button>
              <Button
                variant="contained"
                disabled={disableSubmmit}
                color="primary"
                sx={{ height: '30px', width: '70px' }}
                onClick={handleSaveRework}
              >
                {' '}
                Save
              </Button>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={1}
        sx={{ alignItems: 'stretch', marginTop: '5px', maxHeight: '55vh', overflowX: 'hidden' }}
      >
        <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
          <ReworkChooseList
            productId={nok.product.id}
            selectedReworks={formValues.reworkActions || []}
            confirmSelection={handleSelectRework}
            confirmChange={(value) => handleConfirmChange('chooseReworks', value)}
            editable={true}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
          <NokDismantledMaterialForm
            affectedMaterials={affectedMaterials}
            nokDismantledMaterials={formValues.dismantledMaterials}
            confirmSelection={handleDismantledMaterial}
            confirmChange={(value: boolean) => handleConfirmChange('dismantledMaterials', value)}
            editable={true}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default NokReworkForm;
