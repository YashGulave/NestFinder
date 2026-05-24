// Static mock data for neighborhood insights
export const neighborhoodData = {
  Mumbai: {
    Bandra: {
      schools: [
        { name: 'St. Stanislaus High School', distance: '0.8 km', rating: 4.5 },
        { name: 'Dhirubhai Ambani International', distance: '1.2 km', rating: 4.8 },
        { name: 'Bandra West Municipal School', distance: '0.5 km', rating: 4.0 },
      ],
      hospitals: [
        { name: 'Lilavati Hospital', distance: '1.5 km', rating: 4.6 },
        { name: 'Breach Candy Hospital', distance: '2.0 km', rating: 4.7 },
      ],
      transport: [
        { name: 'Bandra Railway Station', type: 'Train', distance: '0.3 km' },
        { name: 'Bandra Metro', type: 'Metro', distance: '0.7 km' },
        { name: 'Bandra Bus Depot', type: 'Bus', distance: '0.4 km' },
      ],
    },
    Andheri: {
      schools: [
        { name: 'Ryan International School', distance: '1.0 km', rating: 4.3 },
        { name: 'Podar International School', distance: '1.5 km', rating: 4.5 },
      ],
      hospitals: [
        { name: 'Kokilaben Hospital', distance: '2.5 km', rating: 4.8 },
        { name: 'CritiCare Hospital', distance: '1.0 km', rating: 4.2 },
      ],
      transport: [
        { name: 'Andheri Railway Station', type: 'Train', distance: '0.5 km' },
        { name: 'Andheri Metro', type: 'Metro', distance: '0.2 km' },
      ],
    },
    Powai: {
      schools: [
        { name: 'Hiranandani Foundation School', distance: '0.6 km', rating: 4.6 },
        { name: 'Podar International Powai', distance: '1.0 km', rating: 4.4 },
      ],
      hospitals: [
        { name: 'Hiranandani Hospital', distance: '0.8 km', rating: 4.5 },
      ],
      transport: [
        { name: 'Powai Bus Stop', type: 'Bus', distance: '0.3 km' },
        { name: 'Kanjurmarg Metro', type: 'Metro', distance: '2.0 km' },
      ],
    },
  },
  Bangalore: {
    Koramangala: {
      schools: [
        { name: 'National Public School', distance: '1.0 km', rating: 4.7 },
        { name: 'Baldwin Boys High School', distance: '2.0 km', rating: 4.5 },
      ],
      hospitals: [
        { name: 'Manipal Hospital', distance: '1.5 km', rating: 4.6 },
        { name: 'Fortis Hospital', distance: '3.0 km', rating: 4.8 },
      ],
      transport: [
        { name: 'Koramangala Bus Stop', type: 'Bus', distance: '0.2 km' },
        { name: 'Silk Board Metro', type: 'Metro', distance: '2.5 km' },
      ],
    },
    Indiranagar: {
      schools: [
        { name: 'Delhi Public School', distance: '1.5 km', rating: 4.6 },
      ],
      hospitals: [
        { name: 'Columbia Asia Hospital', distance: '1.0 km', rating: 4.4 },
      ],
      transport: [
        { name: 'Indiranagar Metro', type: 'Metro', distance: '0.5 km' },
      ],
    },
  },
  Delhi: {
    'South Delhi': {
      schools: [
        { name: 'Modern School', distance: '1.0 km', rating: 4.8 },
        { name: 'DPS South Delhi', distance: '2.0 km', rating: 4.7 },
      ],
      hospitals: [
        { name: 'AIIMS Delhi', distance: '3.0 km', rating: 4.9 },
        { name: 'Max Hospital Saket', distance: '1.5 km', rating: 4.6 },
      ],
      transport: [
        { name: 'Saket Metro', type: 'Metro', distance: '0.8 km' },
        { name: 'Green Park Metro', type: 'Metro', distance: '1.2 km' },
      ],
    },
  },
  Pune: {
    Hinjewadi: {
      schools: [
        { name: 'Vibgyor High School', distance: '1.5 km', rating: 4.4 },
      ],
      hospitals: [
        { name: 'Ruby Hall Clinic', distance: '5.0 km', rating: 4.5 },
      ],
      transport: [
        { name: 'Hinjewadi Bus Stop', type: 'Bus', distance: '0.5 km' },
      ],
    },
  },
};

export const getNeighborhoodInsights = (city, locality) => {
  const cityData = neighborhoodData[city];
  if (!cityData) {
    return getDefaultInsights();
  }
  const localityData = cityData[locality];
  if (!localityData) {
    return getDefaultInsights();
  }
  return localityData;
};

const getDefaultInsights = () => ({
  schools: [
    { name: 'Local Public School', distance: '1.0 km', rating: 4.0 },
    { name: 'City International School', distance: '2.0 km', rating: 4.2 },
  ],
  hospitals: [
    { name: 'City General Hospital', distance: '1.5 km', rating: 4.3 },
    { name: 'Community Health Center', distance: '2.5 km', rating: 4.0 },
  ],
  transport: [
    { name: 'Nearest Bus Stop', type: 'Bus', distance: '0.5 km' },
    { name: 'Nearest Metro Station', type: 'Metro', distance: '1.5 km' },
  ],
});
