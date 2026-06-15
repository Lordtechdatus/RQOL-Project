import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import { Box, Chip, Grid, LinearProgress, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import ChartCard from '../components/ChartCard.jsx';
import KPICard from '../components/KPICard.jsx';
import { districtProfiles, pillars } from '../data/districts.js';
import { isOfficialSmartCity, officialSmartCities } from '../data/smartCities.js';

export default function DistrictProfile() {
  const [district, setDistrict] = useState('Bhopal');
  const profile = districtProfiles[district];
  const radarData = useMemo(
    () => pillars.map((pillar) => ({ pillar, score: profile.scores[pillar] })),
    [profile],
  );

  return (
    <Box>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} sx={{ mb: 3 }}>
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography variant="h4">Smart City Profile</Typography>
            {isOfficialSmartCity(district) && (
              <Chip icon={<LocationCityIcon />} label="Smart City" color="secondary" />
            )}
          </Stack>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Compare pillar-wise development performance for the seven Madhya Pradesh Smart Cities.
          </Typography>
        </Box>
        <TextField select label="Select Smart City" value={district} onChange={(event) => setDistrict(event.target.value)} sx={{ minWidth: 260 }}>
          {officialSmartCities.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <KPICard title="Overall QoL Score" value={profile.overallScore} icon={<WorkspacePremiumIcon />} accent="secondary" />
        </Grid>
        <Grid item xs={12} md={4}>
          <KPICard title="Smart City Rank" value={`#${profile.stateRank}`} caption="Among official MP Smart Cities" />
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2.5, height: '100%', border: '1px solid #e4ebf5' }}>
            <Typography variant="subtitle1">Development Band</Typography>
            <Chip sx={{ mt: 1.5 }} color={profile.overallScore >= 80 ? 'success' : 'primary'} label={profile.overallScore >= 80 ? 'High Performing' : 'Improving'} />
          </Paper>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard title="8 RQOL Pillars Radar" subtitle={`${district} pillar-wise scores`}>
            <ResponsiveContainer width="100%" height={430}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="pillar" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Score" dataKey="score" stroke="#1455a3" fill="#1455a3" fillOpacity={0.28} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={5}>
          <ChartCard title="Pillar-wise Scores" subtitle="Operational view for departments">
            <Stack spacing={2}>
              {pillars.map((pillar) => (
                <Box key={pillar}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
                    <Typography variant="body2" fontWeight={700}>
                      {pillar}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {profile.scores[pillar]}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={profile.scores[pillar]}
                    sx={{ height: 9, borderRadius: 10, bgcolor: '#e8eef6' }}
                    color={profile.scores[pillar] >= 80 ? 'success' : 'primary'}
                  />
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
}
