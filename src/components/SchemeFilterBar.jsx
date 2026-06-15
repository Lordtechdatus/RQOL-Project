import { Grid, MenuItem, TextField } from '@mui/material';

function uniqueValues(schemes, field) {
  return [...new Set(schemes.map((scheme) => scheme[field]).filter(Boolean))].sort();
}

export default function SchemeFilterBar({ schemes, filters, onFilterChange }) {
  const sectors = uniqueValues(schemes, 'sector');
  const rqolPillars = uniqueValues(schemes, 'rqolPillar');

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} lg={3}>
        <TextField
          select
          fullWidth
          label="Scheme Type"
          value={filters.type}
          onChange={(event) => onFilterChange('type', event.target.value)}
        >
          <MenuItem value="All">All Types</MenuItem>
          <MenuItem value="Central">Central</MenuItem>
          <MenuItem value="State">State</MenuItem>
        </TextField>
      </Grid>
      <Grid item xs={12} sm={6} lg={3}>
        <TextField
          select
          fullWidth
          label="Sector"
          value={filters.sector}
          onChange={(event) => onFilterChange('sector', event.target.value)}
        >
          <MenuItem value="All">All Sectors</MenuItem>
          {sectors.map((sector) => (
            <MenuItem key={sector} value={sector}>
              {sector}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} sm={6} lg={3}>
        <TextField
          select
          fullWidth
          label="RQOL Pillar"
          value={filters.rqolPillar}
          onChange={(event) => onFilterChange('rqolPillar', event.target.value)}
        >
          <MenuItem value="All">All Pillars</MenuItem>
          {rqolPillars.map((pillar) => (
            <MenuItem key={pillar} value={pillar}>
              {pillar}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} sm={6} lg={3}>
        <TextField
          fullWidth
          label="Search"
          value={filters.search}
          onChange={(event) => onFilterChange('search', event.target.value)}
          placeholder="Search scheme, department, beneficiary"
        />
      </Grid>
    </Grid>
  );
}
