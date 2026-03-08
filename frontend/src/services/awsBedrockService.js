// AWS Bedrock Service - Now uses Gemini as the primary AI service
// This file provides AI responses using Google Gemini API (free tier available)

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

/**
 * Call Gemini API for AI responses
 * @param {string} question - User's question
 * @param {object} farmerData - Farmer's profile data
 * @param {string} langKey - Language code
 * @returns {Promise<object>} - AI response
 */
export const callAWSBedrock = async (
  question,
  farmerData = {},
  langKey = 'hi',
) => {
  try {
    const langName = getLangName(langKey);

    // Build context
    let context = `You are KALPA, a helpful farming assistant for Indian farmers.\n`;
    context += `Respond in ${langName} language only.\n`;
    context += `Keep answers practical, short (2-3 sentences), and easy to understand.\n\n`;

    // Farmer info
    if (farmerData?.name) context += `Farmer name: ${farmerData.name}\n`;
    if (farmerData?.village || farmerData?.district) {
      context += `Location: ${farmerData.village || farmerData.district}\n`;
    }
    if (farmerData?.farmSize) context += `Farm Size: ${farmerData.farmSize}\n`;
    if (farmerData?.crop) context += `Current Crop: ${farmerData.crop}\n`;

    const fullPrompt = `${context}

User's question: "${question}"

Please answer with practical farming advice:`;

    const url = `${GEMINI_BASE_URL}?key=${GEMINI_API_KEY}`;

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
          maxOutputTokens: 500,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return {
      success: true,
      answer:
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        'No response generated',
      intent: 'ai_response',
      source: 'gemini',
      data: null,
    };
  } catch (error) {
    console.error('Gemini call failed:', error);
    return {
      success: false,
      error: error.message,
      answer: null,
    };
  }
};

/**
 * Get language name from code
 */
const getLangName = (langKey) => {
  const map = {
    hindi: 'Hindi',
    marathi: 'Marathi',
    kannada: 'Kannada',
    telugu: 'Telugu',
    english: 'English',
    hi: 'Hindi',
    mr: 'Marathi',
    kn: 'Kannada',
    te: 'Telugu',
    en: 'English',
  };
  return map[langKey] || 'Hindi';
};

/**
 * Check if Gemini is configured
 * @returns {boolean}
 */
export const isAWSConfigured = () => {
  return !!GEMINI_API_KEY;
};

/**
 * Get API status
 * @returns {string}
 */
export const getAPIStatus = () => {
  if (GEMINI_API_KEY) {
    return 'Gemini API configured';
  }
  return 'API key not configured';
};
