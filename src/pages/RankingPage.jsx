import { Box, Chip, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import { districtScores } from '../data/dashboardData.js';

const columns = [
  { field: 'rank', headerName: 'Rank', sortable: true },
  { field: 'district', headerName: 'Smart City', sortable: true },
  {
    field: 'score',
    headerName: 'Overall Score',
    sortable: true,
    render: (value) => <Chip label={value} color={value >= 80 ? 'success' : 'primary'} />,
  },
  { field: 'agriculture', headerName: 'Agriculture', sortable: true },
  { field: 'education', headerName: 'Education', sortable: true },
  { field: 'health', headerName: 'Health', sortable: true },
  { field: 'infrastructure', headerName: 'Infrastructure', sortable: true },
];

export default function RankingPage() {
  const [sortConfig, setSortConfig] = useState({ field: 'rank', direction: 'asc' });

  const rows = useMemo(() => {
    const ranked = [...districtScores]
      .sort((a, b) => b.score - a.score)
      .map((district, index) => ({ ...district, rank: index + 1 }));

    return ranked.sort((a, b) => {
      const direction = sortConfig.direction === 'asc' ? 1 : -1;
      const left = a[sortConfig.field];
      const right = b[sortConfig.field];
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction;
      return String(left).localeCompare(String(right)) * direction;
    });
  }, [sortConfig]);

  function handleSort(field) {
    setSortConfig((current) => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  return (
    <Box>
      <Typography variant="h4">Ranking Page</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
        Sort Smart City performance across composite and pillar scores.
      </Typography>
      <DataTable columns={columns} rows={rows} sortConfig={sortConfig} onSort={handleSort} />
    </Box>
  );
}
