import ApartmentIcon from '@mui/icons-material/Apartment';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import InsightsIcon from '@mui/icons-material/Insights';
import LowPriorityIcon from '@mui/icons-material/LowPriority';
import PublicIcon from '@mui/icons-material/Public';
import TableChartIcon from '@mui/icons-material/TableChart';
import { Box, Grid, Typography } from '@mui/material';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard.jsx';
import KPICard from '../components/KPICard.jsx';
import MapPlaceholder from '../components/MapPlaceholder.jsx';
import { districtScores, kpis, qolTrend, schemeDistribution } from '../data/dashboardData.js';

const pieColors = ['#1455a3', '#2e7d32'];

export default function DashboardHome() {
  const topDistricts = [...districtScores].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <Box>
      <Typography variant="h4">Dashboard Home</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Smart-Cities-only view of quality of life, schemes, indicators, and city performance.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard title="Total Smart Cities" value={kpis.totalSmartCities} icon={<ApartmentIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard title="Total Central Schemes" value={kpis.totalCentralSchemes} icon={<PublicIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard title="Total MP Schemes" value={kpis.totalMPSchemes} icon={<AssessmentIcon />} accent="secondary" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard title="Total Indicators" value={kpis.totalIndicators} icon={<TableChartIcon />} />
        </Grid>
        <Grid item xs={12} sm={6} lg={4}>
          <KPICard title="Average QoL Score" value={kpis.averageQoLScore} icon={<InsightsIcon />} accent="secondary" />
        </Grid>
        <Grid item xs={12} sm={6} lg={4}>
          <KPICard title="Top Performing City" value={kpis.topPerformingDistrict} icon={<EmojiEventsIcon />} caption="Highest composite QoL score" />
        </Grid>
        <Grid item xs={12} sm={6} lg={4}>
          <KPICard title="Lowest Performing City" value={kpis.lowestPerformingDistrict} icon={<LowPriorityIcon />} accent="secondary" caption="Priority support Smart City" />
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard title="Top 5 Smart Cities" subtitle="Composite rural quality-of-life score">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={topDistricts}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="district" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#1455a3" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={5}>
          <ChartCard title="Scheme Distribution" subtitle="Central versus state programme mix">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={schemeDistribution} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                  {schemeDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard title="QoL Trend" subtitle="State average over time">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={qolTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis domain={[50, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#2e7d32" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard title="MP Smart Cities Map" subtitle="Static Smart City marker preview">
            <MapPlaceholder />
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
}
