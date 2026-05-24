// Score-based property recommendation engine
export const calculateRecommendationScore = (property, preferences) => {
  let score = 0;
  const reasons = [];

  // City match (30 points)
  if (
    preferences.preferredCity &&
    property.city.toLowerCase() === preferences.preferredCity.toLowerCase()
  ) {
    score += 30;
    reasons.push('Matches your preferred city');
  }

  // Budget match (25 points)
  if (preferences.budget > 0) {
    const budgetDiff = Math.abs(property.price - preferences.budget) / preferences.budget;
    if (budgetDiff <= 0.1) {
      score += 25;
      reasons.push('Within your budget range');
    } else if (budgetDiff <= 0.25) {
      score += 15;
      reasons.push('Close to your budget');
    } else if (budgetDiff <= 0.5) {
      score += 5;
      reasons.push('Slightly above/below budget');
    }
  }

  // Listing type match (15 points)
  if (preferences.listingType && property.type === preferences.listingType) {
    score += 15;
    reasons.push(`Available for ${property.type}`);
  }

  // BHK match (15 points)
  if (preferences.bhk > 0 && property.bhk === preferences.bhk) {
    score += 15;
    reasons.push(`${property.bhk} BHK as preferred`);
  } else if (preferences.bhk > 0 && Math.abs(property.bhk - preferences.bhk) === 1) {
    score += 8;
    reasons.push('Similar BHK configuration');
  }

  // Amenities match (15 points max)
  if (preferences.amenities?.length > 0 && property.amenities?.length > 0) {
    const matchedAmenities = preferences.amenities.filter((a) =>
      property.amenities.some((pa) => pa.toLowerCase() === a.toLowerCase())
    );
    const amenityScore = Math.min(
      15,
      (matchedAmenities.length / preferences.amenities.length) * 15
    );
    score += amenityScore;
    if (matchedAmenities.length > 0) {
      reasons.push(`Has ${matchedAmenities.length} of your preferred amenities`);
    }
  }

  return { score, reasons };
};

export const getTopRecommendations = (properties, preferences, limit = 5) => {
  const scored = properties
    .filter((p) => p.status === 'available')
    .map((property) => {
      const { score, reasons } = calculateRecommendationScore(property, preferences);
      return {
        property,
        score,
        explanation: reasons.length > 0 ? reasons.join('. ') + '.' : 'General match based on availability.',
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored;
};

// Find similar properties based on location, price, category, bhk
export const findSimilarProperties = (targetProperty, allProperties, limit = 4) => {
  return allProperties
    .filter(
      (p) =>
        p._id.toString() !== targetProperty._id.toString() &&
        p.status === 'available'
    )
    .map((property) => {
      let similarity = 0;

      // Same city (+30)
      if (property.city === targetProperty.city) similarity += 30;
      // Same locality (+20)
      if (property.locality === targetProperty.locality) similarity += 20;
      // Same category (+20)
      if (property.category === targetProperty.category) similarity += 20;
      // Same BHK (+15)
      if (property.bhk === targetProperty.bhk) similarity += 15;
      // Price within 20% (+15)
      const priceDiff =
        Math.abs(property.price - targetProperty.price) / targetProperty.price;
      if (priceDiff <= 0.2) similarity += 15;

      return { property, similarity };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map((item) => item.property);
};
