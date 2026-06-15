import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';

export default function SchemeCard({ scheme }) {
  const schemeName = scheme.schemeName || scheme.name;
  const schemeType = scheme.schemeType || scheme.type;
  const sector = scheme.sector || scheme.pillar;
  const rqolPillar = scheme.rqolPillar || scheme.pillar;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Typography variant="subtitle1">{schemeName}</Typography>
          <Chip size="small" label={schemeType} color={schemeType === 'Central' ? 'primary' : 'secondary'} />
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {scheme.department}
        </Typography>
        <Typography variant="body2" sx={{ mt: 2 }}>
          {scheme.description}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
          <Chip size="small" variant="outlined" label={scheme.beneficiary} />
          <Chip size="small" color="success" variant="outlined" label={sector} />
          <Chip size="small" color="primary" variant="outlined" label={rqolPillar} />
        </Stack>
        {scheme.officialLink && (
          <Button
            size="small"
            endIcon={<OpenInNewIcon />}
            href={scheme.officialLink}
            sx={{ mt: 2, px: 0 }}
          >
            Official link placeholder
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
