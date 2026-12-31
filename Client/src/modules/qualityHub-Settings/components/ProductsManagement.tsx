import { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { Grid, Paper, Box, Typography, Button, List, ListItemButton, ListItemText, Divider } from '@mui/material';

import Product from './product/Products';
import ProductGrp from './productGroup/ProductGrps';
import Material from './material/Materials';
import RecipeProductChoice from './recipe/RecipeProductChoice';
import Reworks from './rework/Rework';

const ProductsManagement = () => {
  const navigate = useNavigate();

  type ShowListForm = 'PRODUCT' | 'PRODUCT_GRP' | 'RECIPE' | 'MATERIAL' | 'REWORK' | 'NONE';

  const [showListForm, setShowListForm] = useState<ShowListForm>('NONE');

  return (
    <Paper
      sx={{
        marginTop: 1,
        border: 'solid',
        borderRadius: 2,
        borderColor: '#1976d270',
        width: '99.7%',
        height: '88vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          ...{
            ...{ flexShrink: 0 },
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: '#1976d270',
          },
          borderRadius: 2,
        }}
      >
        <Grid
          container
          color="white"
          sx={{
            bgcolor: '#1976D2',
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          <Typography sx={{ margin: 1 }}>PRODUCT SETTINGS</Typography>
          <Button
            onClick={() => navigate('/quality-setting')}
            variant="contained"
            sx={{ height: '35px', marginRight: 1, ml: 'auto', bgcolor: '#398adb' }}
          >
            close
          </Button>
        </Grid>
      </Box>

      {/* Body: Fixed Left Menu + Scrollable Full-Width Right Content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flex: 1,
          minHeight: 0,
          width: 'full',
          overflow: 'hidden',
        }}
      >
        {/* Fixed Left Sidebar */}
        <Box
          sx={{
            ...{
              width: '200px',
              flexShrink: 0,
              bgcolor: '#E5E7E9',
              height: '100%',
              overflowY: 'auto',
              borderRight: '1px solid #1976d270',
            },
            p: 2,
          }}
        >
          <List disablePadding>
            <ListItemButton onClick={() => setShowListForm('PRODUCT_GRP')}>
              <ListItemText primary="Product Groups" sx={{ color: 'black' }} />
            </ListItemButton>
            <Divider />
            <ListItemButton onClick={() => setShowListForm('PRODUCT')}>
              <ListItemText primary="Products" sx={{ color: 'black' }} />
            </ListItemButton>
            <Divider />
            <ListItemButton onClick={() => setShowListForm('MATERIAL')}>
              <ListItemText primary="Materials" sx={{ color: 'black' }} />
            </ListItemButton>
            <Divider />
            <ListItemButton onClick={() => setShowListForm('RECIPE')}>
              <ListItemText primary="Recipes" sx={{ color: 'black' }} />
            </ListItemButton>
            <Divider />
            <ListItemButton onClick={() => setShowListForm('REWORK')}>
              <ListItemText primary="Rework" sx={{ color: 'black' }} />
            </ListItemButton>
          </List>
        </Box>

        {/* Full-Width Scrollable Right Pane */}
        <Box
          sx={{
            ...{
              flex: 1,
              minWidth: 0,
              height: '100%',
              overflowY: 'auto',
              overflowX: 'hidden',
              boxSizing: 'border-box',
              width: '98%',
            },
            p: 2,
          }}
        >
          {showListForm === 'PRODUCT' && <Product />}
          {showListForm === 'PRODUCT_GRP' && <ProductGrp />}
          {showListForm === 'MATERIAL' && <Material />}
          {showListForm === 'RECIPE' && <RecipeProductChoice />}
          {showListForm === 'REWORK' && <Reworks />}
        </Box>
      </Box>
    </Paper>
  );
};

export default ProductsManagement;
