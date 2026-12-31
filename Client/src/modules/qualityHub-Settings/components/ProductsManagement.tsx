import { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { Grid, Paper, Box, Typography, Button, List, ListItem, ListItemText, Divider } from '@mui/material';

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
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        borderRadius={2}
        bgcolor="#1976d270"
        sx={{ flexShrink: 0 }}
      >
        <Grid
          container
          bgcolor="#1976d2d9"
          color="white"
          justifyContent="space-between"
          alignItems="center"
          flexDirection="row"
        >
          <Typography margin={1}>PRODUCT SETTINGS</Typography>
          <Button
            onClick={() => navigate('/quality-setting')}
            variant="contained"
            sx={{ height: '39px', marginRight: 1 }}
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
          p={2}
          sx={{
            width: '180px',
            flexShrink: 0,
            bgcolor: '#E5E7E9',
            height: '100%',
            overflowY: 'auto',
            borderRight: '1px solid #1976d270',
          }}
        >
          <List disablePadding>
            <ListItem button onClick={() => setShowListForm('PRODUCT_GRP')}>
              <ListItemText primary="Product Groups" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem button onClick={() => setShowListForm('PRODUCT')}>
              <ListItemText primary="Products" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem button onClick={() => setShowListForm('MATERIAL')}>
              <ListItemText primary="Materials" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem button onClick={() => setShowListForm('RECIPE')}>
              <ListItemText primary="Recipes" sx={{ color: 'black' }} />
            </ListItem>
            <Divider />
            <ListItem button onClick={() => setShowListForm('REWORK')}>
              <ListItemText primary="Rework" sx={{ color: 'black' }} />
            </ListItem>
          </List>
        </Box>

        {/* Full-Width Scrollable Right Pane */}
        <Box
          p={2}
          sx={{
            flex: 1,
            minWidth: 0,
            height: '100%',
            overflowY: 'auto',
            overflowX: 'hidden',
            boxSizing: 'border-box',
            width: '98%',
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
