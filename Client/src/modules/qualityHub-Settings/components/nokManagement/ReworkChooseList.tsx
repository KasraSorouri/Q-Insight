import { useEffect, useState } from 'react';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableSortLabel,
  Box,
  TableRow,
  Checkbox,
  Typography,
  Grid,
  Button,
  Stack,
} from '@mui/material';

import { visuallyHidden } from '@mui/utils';

import { Rework } from '../../../../types/QualityHubTypes';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import reworkServices from '../../services/reworkServices';
import dayjs from 'dayjs';

interface EnhancedTableHeadProps {
  order: 'asc' | 'desc';
  orderBy: keyof Rework;
  onRequestSort: (_event: React.MouseEvent<unknown>, property: string) => void;
}

type RecipeListProps = {
  productId: number;
  selectedReworks: number[];
  confirmSelection: (reworks: Rework[]) => void;
  confirmChange: (value: boolean) => void;
  editable: boolean;
};

const ReworkChooseList = ({
  productId,
  selectedReworks,
  confirmSelection,
  confirmChange,
  editable,
}: RecipeListProps) => {
  const [selectedRw, setSelectedRw] = useState<number[]>([]);
  const [confirmActive, setConfirmActive] = useState<boolean>(false);

  useEffect(() => {
    setSelectedRw(selectedReworks);
  }, [selectedReworks]);

  const filterParameters = {
    productId: productId,
  };

  const reworkResults = useQuery({
    queryKey: ['reworks', filterParameters],
    queryFn: async () => {
      const response = await reworkServices.getFilteredRework(filterParameters);
      return response;
    },
    ...{ refetchOnWindowFocus: false, enabled: true },
  });

  const reworks: Rework[] = reworkResults.data || [];

  // Sort Items
  const [sort, setSort] = useState<{ sortItem: keyof Rework; sortOrder: number }>({
    sortItem: 'reworkShortDesc',
    sortOrder: 1,
  });
  const order: 'asc' | 'desc' = sort.sortOrder === 1 ? 'asc' : 'desc';
  const orderBy: keyof Rework = sort.sortItem;

  const sortedReworks: Rework[] = reworks.sort((a, b) => {
    const aValue = a[orderBy];
    const bValue = b[orderBy];

    if (aValue !== undefined && bValue !== undefined) {
      if (aValue < bValue) {
        return -1 * sort.sortOrder;
      }
      if (aValue > bValue) {
        return 1 * sort.sortOrder;
      }
    }
    return 0;
  });

  const columnHeader = [
    {
      id: 'reworkShortDesc',
      lable: 'Description',
      witdh: '27%',
      minWidth: '17px',
      maxWidth: '25px',
      borderRight: true,
    },
    { id: 'nokCode', lable: 'NOK Code', width: '10%', minWidth: '13px', maxWidth: '35px', borderRight: true },
    { id: 'station', lable: 'Station', width: '20%', minWidth: '15px', maxWidth: '30px', borderRight: true },
    { id: 'order', lable: 'order', width: '7%', minWidth: '20px', maxWidth: '30px', borderRight: true },
    { id: 'creationDate', lable: 'Creation Date', width: '12%', minWidth: '10px', maxWidth: '30px', borderRight: true },
    { id: 'active', lable: 'Active', width: '20px', maxWidth: '35px', vertical: true },
  ];

  const EnhancedTableHead: React.FC<EnhancedTableHeadProps> = ({ order, orderBy, onRequestSort }) => {
    const createSortHandler = (property: string) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };

    return (
      <TableHead>
        <TableRow>
          <TableCell
            key={'select'}
            align="right"
            sx={{
              backgroundColor: '#1976d2',
              color: 'white',
              width: '40px',
              borderRight: '1px solid white',
            }}
          />
          {columnHeader.map((column) => (
            <TableCell
              key={column.id}
              align="center"
              sx={{
                width: column.width ?? undefined,
                minWidth: column.minWidth,
                padding: '5px',
                backgroundColor: '#1976d2',
                color: 'white',
                borderRight: column.borderRight ? '1px solid white' : undefined,
                verticalAlign: 'middle',
              }}
              sortDirection={orderBy === column.id ? order : false}
            >
              <TableSortLabel
                active={orderBy === column.id}
                direction={orderBy === column.id ? order : 'asc'}
                onClick={createSortHandler(column.id)}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  height: '100%',
                  color: 'white',
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': {
                    color: 'rgba(255, 255, 255, 0.7) !important',
                    flexShrink: 0,
                    margin: column.vertical ? '0 0 0 0' : '0 0 0 0',
                  },
                  marginLeft: 1,
                }}
              >
                {orderBy === column.id ? (
                  <Box sx={visuallyHidden}>{order === 'desc' ? 'sorted descending' : 'sorted ascending'}</Box>
                ) : null}

                <Box
                  component="span"
                  sx={{
                    display: 'inline-flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    ...(column.vertical
                      ? {
                          writingMode: 'vertical-rl',
                          textOrientation: 'mixed',
                          whiteSpace: 'normal',
                          overflowWrap: 'anywhere',
                          wordBreak: 'break-word',
                          maxHeight: '70px',
                          lineHeight: 1.15,
                        }
                      : {
                          whiteSpace: 'normal',
                          overflowWrap: 'break-word',
                        }),
                  }}
                >
                  {column.lable}
                </Box>
              </TableSortLabel>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
    );
  };

  const handleRequestSort = (_event: React.MouseEvent<unknown>, property: keyof Rework) => {
    const isAsc = orderBy === property && order === 'asc';
    setSort({ sortItem: property, sortOrder: isAsc ? -1 : 1 });
  };

  const handleSelect = (_event: React.MouseEvent<unknown>, id: number) => {
    const selectedIndex = id;
    setConfirmActive(true);
    if (selectedRw.includes(selectedIndex)) {
      const newSelected = selectedRw.filter((id) => id !== selectedIndex);
      setSelectedRw(newSelected);
    } else {
      const newSelected = selectedRw.concat(selectedIndex);
      setSelectedRw(newSelected);
    }
    confirmChange(false);
  };

  const isSelected = (id: number) => selectedRw.indexOf(id) !== -1;

  const handleResetSelection = () => {
    setSelectedRw([]);
    setConfirmActive(true);
    confirmChange(false);
  };

  const handleConfirmSelection = () => {
    confirmChange(true);
    setConfirmActive(false);
    const selectedReworks = reworks.filter((rework) => selectedRw.includes(rework.id));
    confirmSelection(selectedReworks);
  };

  return (
    <Paper sx={{ pointerEvents: editable ? 'all' : 'none' }}>
      <Grid
        container
        color={'white'}
        sx={{ bgcolor: '#1976d2d9', justifyContent: 'space-between', flexDirection: 'row' }}
      >
        <Typography sx={{ margin: 1 }}>{selectedRw.length} Rework is Selected</Typography>
        <Stack direction={'row'} spacing={1} sx={{ margin: 0.5 }}>
          <Button variant="contained" color="primary" sx={{ height: '30px' }} onClick={handleResetSelection}>
            Clear Selection
          </Button>
          <Button
            variant="contained"
            color="primary"
            disabled={!confirmActive}
            sx={{ height: '30px' }}
            onClick={handleConfirmSelection}
          >
            Confirm
          </Button>
        </Stack>
      </Grid>
      <TableContainer
        sx={{ maxHeight: '300px', width: '100%', maxWidth: '100%', overflowY: 'auto', overflowX: 'hidden' }}
      >
        <Table
          stickyHeader
          aria-label="sticky table"
          size="small"
          sx={{
            width: '100%',
            tableLayout: 'fixed',
            '& .MuiTableCell-root': { px: 0.75, py: 0.5, overflowWrap: 'anywhere' },
          }}
        >
          <EnhancedTableHead
            order={order}
            orderBy={orderBy}
            onRequestSort={(_event, property) => handleRequestSort(_event, property as keyof Rework)}
          />
          <TableBody>
            {sortedReworks.map((rework, index) => {
              const isItemSelected = isSelected(rework.id);
              const labelId = `enhanced-table-checkbox-${index}`;

              return (
                <React.Fragment key={rework.id}>
                  <TableRow
                    hover
                    onClick={(event) => handleSelect(event, rework.id)}
                    role="checkbox"
                    aria-checked={isItemSelected}
                    tabIndex={-1}
                    key={rework.id}
                    selected={isItemSelected}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell sx={{ ...{ width: '22px', padding: '7px' }, padding: 'none' }}>
                      <Checkbox
                        color="primary"
                        checked={isItemSelected}
                        sx={{ width: '20px', height: '20px', padding: '0px', margin: '0px' }}
                        slotProps={{
                          input: {
                            'aria-labelledby': labelId,
                          },
                        }}
                      />
                    </TableCell>
                    <TableCell align="left" sx={{ borderRight: '1px solid gray' }}>
                      {rework.reworkShortDesc}
                    </TableCell>
                    <TableCell align="center" sx={{ borderRight: '1px solid gray' }}>
                      {rework.nokCode.nokCode}
                    </TableCell>
                    <TableCell align="center" sx={{ borderRight: '1px solid gray' }}>
                      {rework.station.stationName}
                    </TableCell>
                    <TableCell align="center" sx={{ borderRight: '1px solid gray' }}>
                      {rework.order}
                    </TableCell>
                    <TableCell align="center" sx={{ borderRight: '1px solid gray' }}>
                      {dayjs(rework.creationDate).format('YYYY.MM.DD')}
                    </TableCell>
                    <TableCell align="center" sx={{ ...{ padding: '5px' }, padding: 'none' }}>
                      <Box sx={{ justifyContent: 'space-between' }}>
                        <Checkbox checked={rework.active} sx={{ height: '20px', width: '20px' }} />
                      </Box>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default ReworkChooseList;
