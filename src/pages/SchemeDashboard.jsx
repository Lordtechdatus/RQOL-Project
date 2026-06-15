import { Box, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import IndiaMap from '../components/IndiaMap.jsx';
import SchemeFilterBar from '../components/SchemeFilterBar.jsx';
import StateSchemePanel from '../components/StateSchemePanel.jsx';
import {
  getAllSchemes,
  getCentralSchemes,
  getMPSchemes,
} from '../data/stateSchemesData.js';

const indiaStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Puducherry',
];

const defaultFilters = {
  type: 'All',
  sector: 'All',
  rqolPillar: 'All',
  search: '',
};

export default function SchemeDashboard() {
  const [selectedState, setSelectedState] = useState('Madhya Pradesh');
  const [filters, setFilters] = useState(defaultFilters);

  const selectedStateData = {
    stateSchemes: selectedState === 'Madhya Pradesh' ? getMPSchemes() : [],
    centralSchemes: getCentralSchemes(),
  };

  const allSchemes = useMemo(
    () => [...selectedStateData.stateSchemes, ...selectedStateData.centralSchemes],
    [selectedStateData.centralSchemes, selectedStateData.stateSchemes],
  );

  const filteredSchemes = useMemo(
    () =>
      allSchemes.filter((scheme) => {
        return (
          (filters.type === 'All' || scheme.schemeType === filters.type) &&
          (filters.sector === 'All' || scheme.sector === filters.sector) &&
          (filters.rqolPillar === 'All' || scheme.rqolPillar === filters.rqolPillar) &&
          (!filters.search ||
            [scheme.schemeName, scheme.department, scheme.beneficiary, scheme.description]
              .join(' ')
              .toLowerCase()
              .includes(filters.search.toLowerCase()))
        );
      }),
    [allSchemes, filters],
  );

  function handleStateSelect(stateName) {
    setSelectedState(stateName);
    setFilters(defaultFilters);
  }

  function handleFilterChange(field, value) {
    setFilters((current) => ({ ...current, [field]: value }));
  }

  return (
    <Box>
      <Typography variant="h4">India Scheme Explorer</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Click an Indian state to explore state-specific schemes. Madhya Pradesh is fully implemented with static dummy data.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={5}>
          <Paper sx={{ p: 2.5, mb: 2.5, border: '1px solid #e4ebf5' }}>
            <Stack spacing={2}>
              <TextField
                select
                fullWidth
                label="Select State"
                value={selectedState}
                onChange={(event) => handleStateSelect(event.target.value)}
              >
                {indiaStates.map((state) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </TextField>
              <Typography variant="body2" color="text.secondary">
                Madhya Pradesh includes Central + MP schemes. Other states show Central schemes with a state-data placeholder.
              </Typography>
            </Stack>
          </Paper>

          <IndiaMap selectedState={selectedState} onStateSelect={handleStateSelect} />
        </Grid>

        <Grid item xs={12} lg={7}>
          <Paper sx={{ p: 2.5, mb: 2.5, border: '1px solid #e4ebf5' }}>
            <SchemeFilterBar schemes={allSchemes} filters={filters} onFilterChange={handleFilterChange} />
          </Paper>

          <StateSchemePanel
            selectedState={selectedState}
            stateSchemes={selectedStateData.stateSchemes}
            centralSchemes={selectedStateData.centralSchemes}
            filteredSchemes={filteredSchemes}
            totalCentralSchemes={getCentralSchemes().length}
            totalMPSchemes={getMPSchemes().length}
            totalSchemes={getAllSchemes().length}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
