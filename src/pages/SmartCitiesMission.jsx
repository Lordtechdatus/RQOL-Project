import ApartmentIcon from '@mui/icons-material/Apartment';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import { Box, Chip, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard.jsx';
import DataTable from '../components/DataTable.jsx';
import KPICard from '../components/KPICard.jsx';
import MapPlaceholder from '../components/MapPlaceholder.jsx';
import {
  officialSmartCities,
  smartCityKpis,
  smartCityMapPoints,
  smartCityScores,
  smartCityTrend,
} from '../data/smartCities.js';

const columns = [
  { field: 'rank', headerName: 'Rank', sortable: true },
  { field: 'city', headerName: 'Smart City', sortable: true },
  { field: 'score', headerName: 'Mission Score', sortable: true },
  { field: 'urbanMobility', headerName: 'Urban Mobility', sortable: true },
  { field: 'waterSupply', headerName: 'Water Supply', sortable: true },
  { field: 'sanitation', headerName: 'Sanitation', sortable: true },
  { field: 'digitalGovernance', headerName: 'Digital Governance', sortable: true },
];

export default function SmartCitiesMission() {
  const [selectedCity, setSelectedCity] = useState('All');
  const [sortConfig, setSortConfig] = useState({ field: 'rank', direction: 'asc' });

  const filteredScores = useMemo(() => {
    const smartOnly = smartCityScores.filter((item) => officialSmartCities.includes(item.city));
    const ranked = [...smartOnly]
      .sort((a, b) => b.score - a.score)
      .map((item, index) => ({ ...item, rank: index + 1 }));

    const cityFiltered = selectedCity === 'All' ? ranked : ranked.filter((item) => item.city === selectedCity);

    return cityFiltered.sort((a, b) => {
      const direction = sortConfig.direction === 'asc' ? 1 : -1;
      const left = a[sortConfig.field];
      const right = b[sortConfig.field];
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction;
      return String(left).localeCompare(String(right)) * direction;
    });
  }, [selectedCity, sortConfig]);

  const mapPoints = useMemo(
    () =>
      smartCityMapPoints.filter((point) =>
        selectedCity === 'All' ? officialSmartCities.includes(point.name) : point.name === selectedCity,
      ),
    [selectedCity],
  );

  function handleSort(field) {
    setSortConfig((current) => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  return (
    <Box>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} sx={{ mb: 3 }}>
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography variant="h4">Smart Cities Mission</Typography>
            <Chip icon={<LocationCityIcon />} label="Official MP Smart Cities only" color="secondary" />
          </Stack>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Dedicated module filtered to Bhopal, Indore, Jabalpur, Gwalior, Sagar, Satna, and Ujjain.
          </Typography>
        </Box>
        <TextField
          select
          label="Smart Cities Mission"
          value={selectedCity}
          onChange={(event) => setSelectedCity(event.target.value)}
          sx={{ minWidth: 280 }}
        >
          <MenuItem value="All">All Smart Cities Mission cities</MenuItem>
          {officialSmartCities.map((city) => (
            <MenuItem key={city} value={city}>
              {city}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <KPICard title="Total Smart Cities" value={smartCityKpis.totalSmartCities} icon={<ApartmentIcon />} accent="secondary" />
        </Grid>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2.5, height: '100%', border: '1px solid #e4ebf5' }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <FormatListBulletedIcon color="primary" />
              <Typography variant="subtitle1">Smart Cities Listed</Typography>
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {officialSmartCities.map((city) => (
                <Chip key={city} label={city} color="primary" variant="outlined" />
              ))}
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard title="Smart Cities Ranking" subtitle="Only official Madhya Pradesh Smart Cities Mission cities">
            <ResponsiveContainer width="100%" height={330}>
              <BarChart data={filteredScores}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="city" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#2e7d32" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={5}>
          <ChartCard title="Smart Cities Trend" subtitle="Average mission score trend">
            <ResponsiveContainer width="100%" height={330}>
              <LineChart data={smartCityTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis domain={[50, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#1455a3" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard title="Smart Cities Mission Map" subtitle="Map highlights only the selected official Smart Cities">
            <MapPlaceholder
              points={mapPoints}
              label="Smart Cities Mission mode"
              helperText="Only the seven official Madhya Pradesh Smart Cities Mission cities are shown."
            />
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard title="Official Smart Cities Table" subtitle="Sortable city-level static data">
            <DataTable columns={columns} rows={filteredScores} sortConfig={sortConfig} onSort={handleSort} />
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
}
