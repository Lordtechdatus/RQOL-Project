import { officialSmartCities } from './smartCities.js';

export const kpis = {
  totalSmartCities: officialSmartCities.length,
  totalCentralSchemes: 109,
  totalMPSchemes: 41,
  totalIndicators: 11,
  averageQoLScore: 75.9,
  topPerformingDistrict: 'Indore',
  lowestPerformingDistrict: 'Satna',
};

export const districtScores = [
  { district: 'Indore', score: 86, agriculture: 78, education: 91, health: 86, infrastructure: 92 },
  { district: 'Bhopal', score: 82, agriculture: 72, education: 89, health: 85, infrastructure: 90 },
  { district: 'Jabalpur', score: 78, agriculture: 74, education: 82, health: 78, infrastructure: 81 },
  { district: 'Ujjain', score: 75, agriculture: 80, education: 75, health: 72, infrastructure: 77 },
  { district: 'Gwalior', score: 71, agriculture: 70, education: 76, health: 71, infrastructure: 74 },
  { district: 'Sagar', score: 71, agriculture: 73, education: 71, health: 69, infrastructure: 72 },
  { district: 'Satna', score: 68, agriculture: 71, education: 68, health: 66, infrastructure: 69 },
];

export const schemeDistribution = [
  { name: 'Central Schemes', value: 109 },
  { name: 'MP Schemes', value: 41 },
];

export const qolTrend = [
  { year: '2020', score: 61 },
  { year: '2021', score: 64 },
  { year: '2022', score: 67 },
  { year: '2023', score: 70 },
  { year: '2024', score: 73 },
  { year: '2025', score: 76 },
];

export const mapDistricts = [
  { name: 'Bhopal', lat: 23.2599, lng: 77.4126, score: 82 },
  { name: 'Indore', lat: 22.7196, lng: 75.8577, score: 86 },
  { name: 'Gwalior', lat: 26.2183, lng: 78.1828, score: 71 },
  { name: 'Jabalpur', lat: 23.1815, lng: 79.9864, score: 78 },
  { name: 'Sagar', lat: 23.8388, lng: 78.7378, score: 71 },
  { name: 'Satna', lat: 24.6005, lng: 80.8322, score: 68 },
  { name: 'Ujjain', lat: 23.1765, lng: 75.7885, score: 75 },
];
