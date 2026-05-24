import Property from '../models/Property.js';

// Call Gemini API for chatbot responses
const callGemini = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key') {
    // Fallback mock response when API key not configured
    return getMockResponse(prompt);
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await response.json();
    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Sorry, I could not generate a response.'
    );
  } catch {
    return getMockResponse(prompt);
  }
};

// Mock responses for demo without API key
const getMockResponse = (prompt) => {
  const lower = prompt.toLowerCase();
  if (lower.includes('parking')) {
    return 'Based on the property listing, parking availability depends on the specific property. Many listings in this area include dedicated parking. Check the amenities section for "Parking" or contact the owner directly.';
  }
  if (lower.includes('2bhk') || lower.includes('2 bhk')) {
    return 'I can help you find 2BHK properties! Use the search filters on the Properties page to filter by BHK type. You can also set your budget range to find options under your preferred price.';
  }
  if (lower.includes('budget') || lower.includes('price')) {
    return 'To find properties within your budget, use the price range filter on the search page. You can also take our onboarding quiz to get personalized AI recommendations based on your budget preferences.';
  }
  return 'Welcome to NestFinder! I can help you with property searches, amenities info, booking site visits, and neighborhood insights. Try asking about parking, pricing, or specific property features!';
};

// @desc    Property-specific chatbot
// @route   POST /api/ai/chat/property/:propertyId
export const propertyChat = async (req, res) => {
  try {
    const property = await Property.findById(req.params.propertyId).populate(
      'ownerId',
      'name'
    );

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const { message } = req.body;

    const prompt = `You are a helpful real estate assistant for NestFinder platform.
Answer the user's question about this specific property. Be concise and helpful.

Property Details:
- Title: ${property.title}
- Type: ${property.type} (${property.category})
- Location: ${property.locality}, ${property.city}
- Price: ₹${property.price}
- BHK: ${property.bhk}
- Furnishing: ${property.furnishing}
- Amenities: ${property.amenities.join(', ') || 'None listed'}
- Description: ${property.description}
- Status: ${property.status}
- Verified: ${property.verified ? 'Yes' : 'No'}
- Owner: ${property.ownerId?.name || 'Unknown'}

User Question: ${message}

Provide a helpful, accurate answer based on the property data above. If information is not available, say so politely.`;

    const reply = await callGemini(prompt);
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    General assistant chatbot
// @route   POST /api/ai/chat
export const generalChat = async (req, res) => {
  try {
    const { message } = req.body;

    // Fetch available properties for context
    const properties = await Property.find({ status: 'available' })
      .select('title city locality price bhk type category amenities')
      .limit(20);

    const propertyContext = properties
      .map(
        (p) =>
          `${p.title} - ${p.bhk}BHK ${p.category} in ${p.locality}, ${p.city} - ₹${p.price} (${p.type})`
      )
      .join('\n');

    const prompt = `You are NestFinder AI, a real estate discovery assistant for India.
Help users find properties, answer questions about rentals/buying, and guide them through the platform.

Available Properties (sample):
${propertyContext}

User Message: ${message}

Instructions:
- If user asks to find properties (e.g., "Show 2BHK under 15000"), suggest using filters or mention matching properties from the list.
- Be friendly, concise, and helpful.
- Use Indian Rupees (₹) for prices.
- Mention NestFinder features like favourites, site visit booking, and AI recommendations when relevant.`;

    const reply = await callGemini(prompt);
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
