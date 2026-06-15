import FlagIcon from '@mui/icons-material/Flag';
import { Box, Card, CardContent, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import { recommendationCards, recommendationSummary } from '../data/recommendations.js';

const priorityColor = {
  'High Priority': 'error',
  'Medium Priority': 'warning',
  'Low Priority': 'success',
};

export default function RecommendationPage() {
  return (
    <Box>
      <Typography variant="h4">Policy and Recommendation</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Mock decision-support layout for scheme prioritisation using static data only.
      </Typography>

      <Paper sx={{ p: 3, mb: 3, border: '1px solid #e4ebf5' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
          <Box>
            <Typography variant="subtitle1">Selected Smart City</Typography>
            <Typography variant="h5" color="primary.dark">
              {recommendationSummary.selectedDistrict}
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {recommendationSummary.weakAreas.map((area) => (
              <Chip key={area} label={area} color="warning" variant="outlined" />
            ))}
          </Stack>
        </Stack>
      </Paper>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1">Recommended Central Schemes</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                {recommendationSummary.centralSchemes.map((scheme) => (
                  <Chip key={scheme} label={scheme} color="primary" />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1">Recommended MP Schemes</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                {recommendationSummary.mpSchemes.map((scheme) => (
                  <Chip key={scheme} label={scheme} color="secondary" />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        {recommendationCards.map((recommendation) => (
          <Grid item xs={12} md={6} key={recommendation.title}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                  <FlagIcon color={priorityColor[recommendation.priority]} />
                  <Chip label={recommendation.priority} color={priorityColor[recommendation.priority]} size="small" />
                </Stack>
                <Typography variant="subtitle1" sx={{ mt: 2 }}>
                  {recommendation.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {recommendation.action}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                  <Chip size="small" variant="outlined" label={recommendation.pillar} />
                  <Chip size="small" variant="outlined" color="primary" label={recommendation.scheme} />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
