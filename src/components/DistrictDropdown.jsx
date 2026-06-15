import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { officialSmartCities } from '../data/smartCities.js';

export default function DistrictDropdown({ value, onChange, label = 'Smart City', includeAll = false }) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {includeAll && <MenuItem value="All">All Smart Cities</MenuItem>}
        {officialSmartCities.map((district) => (
          <MenuItem key={district} value={district}>
            {district}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
