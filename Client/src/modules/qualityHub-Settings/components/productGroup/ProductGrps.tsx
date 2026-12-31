import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Grid, LinearProgress } from '@mui/material';

import productGrpServices from '../../services/productGrpServices';
import ProductGrpList from './ProductGrpList';

import { useNotificationSet } from '../../../../contexts/NotificationContext';

import { ProductGroup, NewProductGrp } from '../../../../types/QualityHubTypes';
import ProductGrpForm from './ProductGrpForm';

const ProductGrps = () => {
  const [showProductGrpForm, setShowProductGrpForm] = useState<{ show: boolean; formType: 'ADD' | 'EDIT' }>({
    show: false,
    formType: 'ADD',
  });
  const [selectedProductGrp, setSelectedProductGrp] = useState<ProductGroup | null>(null);

  const setNotification = useNotificationSet();

  // Query implementation
  const queryClient = useQueryClient();

  // Add New productGrp
  const newProductGrpMutation = useMutation({
    mutationFn: productGrpServices.createProductGrp,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['productGrps'] });
        setNotification({ message: 'Product Group added successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Edit ProductGrp
  const editProductGrpMutation = useMutation({
    mutationFn: productGrpServices.editProductGrp,
    ...{
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['productGrps'] });
        setNotification({ message: 'Product Group updated successfully!', type: 'info', time: 3 });
      },
      onError: (err) => {
        setNotification({ message: `${err}`, type: 'error', time: 8 });
      },
    },
  });

  // Get ProductGrp List
  const productGrpResults = useQuery({
    queryKey: ['productGrps'],
    queryFn: productGrpServices.getProductGrp,
    ...{ refetchOnWindowFocus: false },
  });

  const productGrps: ProductGroup[] = productGrpResults.data || [];

  const handleProductGrpFormSubmit = (newUserData: NewProductGrp) => {
    if (showProductGrpForm.formType === 'ADD') {
      newProductGrpMutation.mutate(newUserData as NewProductGrp);
    }

    if (showProductGrpForm.formType === 'EDIT') {
      editProductGrpMutation.mutate(newUserData as NewProductGrp);
    }
  };
  return (
    <Grid container spacing={2} sx={{ flexDirection: 'column' }}>
      <Grid>
        {productGrpResults.isLoading && <LinearProgress sx={{ margin: 1 }} />}
        {showProductGrpForm.show && (
          <ProductGrpForm
            productGrpData={selectedProductGrp}
            formType={showProductGrpForm.formType}
            submitHandler={handleProductGrpFormSubmit}
            displayProductGrpForm={setShowProductGrpForm}
          />
        )}
      </Grid>
      <Grid>
        {productGrpResults.data && (
          <ProductGrpList
            productGrps={productGrps}
            selectProductGrp={setSelectedProductGrp}
            displayProductGrpForm={setShowProductGrpForm}
          />
        )}
      </Grid>
    </Grid>
  );
};

export default ProductGrps;
