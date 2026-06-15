import { Box, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import DataTable from './DataTable.jsx';
import SchemeCard from './SchemeCard.jsx';

const columns = [
  { field: 'schemeName', headerName: 'Scheme Name' },
  { field: 'schemeType', headerName: 'Scheme Type' },
  { field: 'department', headerName: 'Department' },
  { field: 'beneficiary', headerName: 'Beneficiary' },
  { field: 'sector', headerName: 'Sector' },
  { field: 'rqolPillar', headerName: 'RQOL Pillar' },
  { field: 'description', headerName: 'Short Description' },
];

export default function StateSchemePanel({
  selectedState,
  stateSchemes,
  centralSchemes,
  filteredSchemes,
  totalCentralSchemes,
  totalMPSchemes,
  totalSchemes,
}) {
  const isMadhyaPradesh = selectedState === 'Madhya Pradesh';

  return (
    <Box>
      <Paper sx={{ p: 3, border: '1px solid #e4ebf5', mb: 2.5 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between">
          <Box>
            <Typography variant="h5">{selectedState}</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              {isMadhyaPradesh
                ? 'Central and Madhya Pradesh schemes are shown for the selected state.'
                : 'State-specific schemes will be added soon.'}
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip color="primary" label={`Total Central Schemes: ${totalCentralSchemes}`} />
            <Chip color="secondary" label={`Total MP Schemes: ${totalMPSchemes}`} />
            <Chip color="success" label={`Total Schemes: ${totalSchemes}`} />
            {isMadhyaPradesh && <Chip variant="outlined" label={`Displayed MP Schemes: ${stateSchemes.length}`} />}
            {!isMadhyaPradesh && <Chip variant="outlined" label={`Displayed Central Schemes: ${centralSchemes.length}`} />}
          </Stack>
        </Stack>
      </Paper>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {filteredSchemes.map((scheme) => (
          <Grid item xs={12} md={6} lg={4} key={scheme.id || scheme.schemeName}>
            <SchemeCard scheme={scheme} />
          </Grid>
        ))}
      </Grid>

      <DataTable columns={columns} rows={filteredSchemes} />
    </Box>
  );
}
