import L from 'leaflet';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Chip, Stack, Typography } from '@mui/material';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { mapDistricts } from '../data/dashboardData.js';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function MapPlaceholder({
  points = mapDistricts,
  label = 'MP Smart Cities map placeholder',
  helperText = 'Replace markers with district polygons when GIS boundary data is connected.',
}) {
  return (
    <Box>
      <MapContainer center={[23.9, 78.2]} zoom={6} scrollWheelZoom={false}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((district) => (
          <Marker key={district.name} position={[district.lat, district.lng]} icon={markerIcon}>
            <Popup>
              <strong>{district.name}</strong>
              <br />
              QoL Score: {district.score}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1.5 }} flexWrap="wrap" useFlexGap>
        <Chip icon={<LocationOnIcon />} label={label} color="primary" variant="outlined" />
        <Typography variant="caption" color="text.secondary">
          {helperText}
        </Typography>
      </Stack>
    </Box>
  );
}
