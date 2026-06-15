import { Box, Chip, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import { indicators } from '../data/indicators.js';
import { pillars } from '../data/districts.js';
import { officialSmartCities } from '../data/smartCities.js';

const columns = [
  { field: 'name', headerName: 'Indicator Name' },
  { field: 'pillar', headerName: 'Pillar' },
  { field: 'district', headerName: 'Smart City' },
  { field: 'value', headerName: 'Value' },
  {
    field: 'status',
    headerName: 'Status',
    render: (value) => (
      <Chip
        size="small"
        label={value}
        color={value === 'Strong' ? 'success' : value === 'Needs Attention' ? 'warning' : 'primary'}
        variant="outlined"
      />
    ),
  },
];

export default function IndicatorExplorer() {
  const [district, setDistrict] = useState('All');
  const [pillar, setPillar] = useState('All');
  const [year, setYear] = useState('All');

  const rows = useMemo(
    () =>
      indicators.filter((indicator) => {
        return (
          (district === 'All' || indicator.district === district) &&
          (pillar === 'All' || indicator.pillar === pillar) &&
          (year === 'All' || indicator.year === Number(year))
        );
      }),
    [district, pillar, year],
  );

  return (
    <Box>
      <Typography variant="h4">Indicator Explorer</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Filter static indicator records by Smart City, pillar, and year.
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2.5 }}>
        <Grid item xs={12} md={4}>
          <TextField select fullWidth label="Smart City" value={district} onChange={(event) => setDistrict(event.target.value)}>
            {['All', ...officialSmartCities].map((item) => (
              <MenuItem key={item} value={item}>
                {item === 'All' ? 'All Smart Cities' : item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField select fullWidth label="Pillar" value={pillar} onChange={(event) => setPillar(event.target.value)}>
            {['All', ...pillars].map((item) => (
              <MenuItem key={item} value={item}>
                {item === 'All' ? 'All Pillars' : item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField select fullWidth label="Year" value={year} onChange={(event) => setYear(event.target.value)}>
            {['All', '2025', '2024', '2023'].map((item) => (
              <MenuItem key={item} value={item}>
                {item === 'All' ? 'All Years' : item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <DataTable columns={columns} rows={rows} />
    </Box>
  );
}
