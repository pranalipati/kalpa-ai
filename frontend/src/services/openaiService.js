// Gemini Service for getting detailed income opportunity information
// (formerly OpenAI Service)

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// Income opportunity prompts in different languages
const getPrompt = (incomeType, language) => {
  const prompts = {
    hindi: {
      system:
        'You are an agricultural expert providing information about extra income opportunities for Indian farmers.',
      user: (type) => `Provide detailed information about: ${type}
      
Include:
1. Step by step to start
2. Required investment (in rupees)
3. Estimated monthly income
4. Where to buy raw materials
5. Where to sell
6. Best season
7. Time required

Provide complete and practical information in HINDI.`,
    },
    english: {
      system:
        'You are an agricultural expert providing information about extra income opportunities for Indian farmers.',
      user: (type) => `Provide detailed information about: ${type}

Include:
1. Step by step to start
2. Required investment (in rupees)
3. Estimated monthly income
4. Where to buy raw materials
5. Where to sell
6. Best season
7. Time required

Provide complete and practical information in English.`,
    },
    kannada: {
      system:
        'You are an agricultural expert providing information about extra income opportunities for Indian farmers.',
      user: (type) => `Provide detailed information about: ${type}

Include:
1. Step by step to start
2. Required investment (in rupees)
3. Estimated monthly income
4. Where to buy raw materials
5. Where to sell
6. Best season
7. Time required

Provide complete and practical information in KANNADA.`,
    },
    marathi: {
      system:
        'You are an agricultural expert providing information about extra income opportunities for Indian farmers.',
      user: (type) => `Provide detailed information about: ${type}

Include:
1. Step by step to start
2. Required investment (in rupees)
3. Estimated monthly income
4. Where to buy raw materials
5. Where to sell
6. Best season
7. Time required

Provide complete and practical information in MARATHI.`,
    },
    telugu: {
      system:
        'You are an agricultural expert providing information about extra income opportunities for Indian farmers.',
      user: (type) => `Provide detailed information about: ${type}

Include:
1. Step by step to start
2. Required investment (in rupees)
3. Estimated monthly income
4. Where to buy raw materials
5. Where to sell
6. Best season
7. Time required

Provide complete and practical information in TELUGU.`,
    },
  };

  const lang = language || 'hindi';
  return prompts[lang] || prompts.hindi;
};

// Get detailed information about an income opportunity
export const getIncomeDetails = async (incomeType, language = 'hindi') => {
  const prompt = getPrompt(incomeType, language);

  const fullPrompt = `${prompt.system}

${prompt.user(incomeType)}`;

  const url = `${GEMINI_BASE_URL}?key=${GEMINI_API_KEY}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: fullPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (error) {
    console.error('Gemini API Error:', error);
    return null;
  }
};

// Search income opportunities by voice/text
export const searchIncomeOpportunities = async (query, language = 'hindi') => {
  const prompt = getPrompt('', language);

  const fullPrompt = `${prompt.system}

List income opportunities that match: ${query}. Just give me names of matching opportunities, one per line. Examples: Mushroom farming, Vermicompost, Poultry, Oil seeds, Beekeeping, Goat farming, Fish farming, Vegetable cultivation`;

  const url = `${GEMINI_BASE_URL}?key=${GEMINI_API_KEY}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: fullPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 200,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (error) {
    console.error('Gemini Search Error:', error);
    return null;
  }
};
