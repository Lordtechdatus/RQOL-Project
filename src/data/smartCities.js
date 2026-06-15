export const officialSmartCities = [
  'Bhopal',
  'Indore',
  'Jabalpur',
  'Gwalior',
  'Sagar',
  'Satna',
  'Ujjain',
];

export const smartCityKpis = {
  totalSmartCities: officialSmartCities.length,
  smartCitiesListed: officialSmartCities.join(', '),
};

export const smartCityScores = [
  { city: 'Indore', score: 86, urbanMobility: 91, waterSupply: 87, sanitation: 94, digitalGovernance: 89 },
  { city: 'Bhopal', score: 82, urbanMobility: 85, waterSupply: 83, sanitation: 86, digitalGovernance: 84 },
  { city: 'Jabalpur', score: 78, urbanMobility: 78, waterSupply: 80, sanitation: 81, digitalGovernance: 77 },
  { city: 'Ujjain', score: 75, urbanMobility: 75, waterSupply: 77, sanitation: 79, digitalGovernance: 73 },
  { city: 'Gwalior', score: 71, urbanMobility: 72, waterSupply: 74, sanitation: 76, digitalGovernance: 71 },
  { city: 'Sagar', score: 71, urbanMobility: 69, waterSupply: 71, sanitation: 72, digitalGovernance: 68 },
  { city: 'Satna', score: 68, urbanMobility: 66, waterSupply: 70, sanitation: 69, digitalGovernance: 67 },
];

export const smartCityMapPoints = [
  { name: 'Bhopal', lat: 23.2599, lng: 77.4126, score: 82 },
  { name: 'Indore', lat: 22.7196, lng: 75.8577, score: 86 },
  { name: 'Jabalpur', lat: 23.1815, lng: 79.9864, score: 78 },
  { name: 'Gwalior', lat: 26.2183, lng: 78.1828, score: 71 },
  { name: 'Sagar', lat: 23.8388, lng: 78.7378, score: 71 },
  { name: 'Satna', lat: 24.6005, lng: 80.8322, score: 68 },
  { name: 'Ujjain', lat: 23.1765, lng: 75.7885, score: 75 },
];

export const smartCityTrend = [
  { year: '2020', score: 58 },
  { year: '2021', score: 62 },
  { year: '2022', score: 66 },
  { year: '2023', score: 70 },
  { year: '2024', score: 74 },
  { year: '2025', score: 77 },
];

export function isOfficialSmartCity(cityName) {
  return officialSmartCities.includes(cityName);
}