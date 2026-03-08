// KALPA AI Service - Uses Gemini + Open-Meteo for live data

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// ============================================
// WEATHER - Open-Meteo (free, no API key needed)
// ============================================
const getWeatherByCity = async (cityName) => {
  try {
    // Step 1: Get lat/lon from city name
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`,
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City not found: ${cityName}`);
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Get weather from Open-Meteo
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
        `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max` +
        `&timezone=Asia/Kolkata&forecast_days=3`,
    );
    const weatherData = await weatherRes.json();

    const current = weatherData.current;
    const daily = weatherData.daily;

    const getCondition = (code) => {
      if (code === 0) return 'Clear sky';
      if (code <= 3) return 'Partly cloudy';
      if (code <= 48) return 'Foggy';
      if (code <= 67) return 'Rainy';
      if (code <= 77) return 'Snowy';
      if (code <= 82) return 'Heavy rain';
      return 'Thunderstorm';
    };

    return {
      city: name,
      country,
      current: {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        precipitation: current.precipitation,
        windSpeed: current.wind_speed_10m,
        condition: getCondition(current.weather_code),
      },
      daily: daily.time.map((date, i) => ({
        date,
        maxTemp: daily.temperature_2m_max[i],
        minTemp: daily.temperature_2m_min[i],
        precipitation: daily.precipitation_sum[i],
        precipChance: daily.precipitation_probability_max[i],
      })),
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    return null;
  }
};

// ============================================
// MARKET PRICES - Agmarknet (via data.gov.in)
// ============================================
const getMarketPrices = async () => {
  try {
    // Using data.gov.in open API for mandi prices
    const res = await fetch(
      `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=579b464db66ec23bdd000001cdd3946e44ce4aab825ef8952f456b6&format=json&limit=20`,
    );
    const data = await res.json();

    if (data.records && data.records.length > 0) {
      return data.records.map((r) => ({
        commodity: r.commodity,
        market: r.market,
        state: r.state,
        minPrice: r.min_price,
        maxPrice: r.max_price,
        modalPrice: r.modal_price,
        date: r.arrival_date,
      }));
    }
    return null;
  } catch (error) {
    console.error('Market price fetch error:', error);
    return null;
  }
};

// ============================================
// LANGUAGE KEY NORMALIZER
// ============================================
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

// ============================================
// BUILD CONTEXT FOR GEMINI
// ============================================
const buildContext = (
  farmerData,
  langKey,
  weatherData,
  marketData,
  location,
) => {
  const langName = getLangName(langKey);
  let context = `You are KALPA, a friendly and expert farming assistant for Indian farmers.\n`;
  context += `Always respond in ${langName} language only.\n`;
  context += `Keep answers practical, short (3-5 sentences), and easy to understand.\n\n`;

  // Farmer info
  if (farmerData?.name) context += `Farmer name: ${farmerData.name}\n`;
  if (farmerData?.village || farmerData?.district) {
    context += `Location: ${farmerData.village || farmerData.district}\n`;
  }
  if (farmerData?.farms?.length > 0) {
    farmerData.farms.forEach((farm, i) => {
      context += `Farm ${i + 1}: `;
      if (farm.farmName) context += `Name: ${farm.farmName}, `;
      if (farm.farmSize) context += `Size: ${farm.farmSize}, `;
      if (farm.farmCrops || farm.crop)
        context += `Crops: ${farm.farmCrops || farm.crop}, `;
      if (farm.soilType) context += `Soil: ${farm.soilType}`;
      context += '\n';
    });
  }

  // REAL weather data
  if (weatherData?.current) {
    const { temperature, humidity, precipitation, windSpeed, condition } =
      weatherData.current;
    context += `\nLive Weather in ${weatherData.city || location}:\n`;
    context += `- Temperature: ${Math.round(temperature)}°C\n`;
    context += `- Humidity: ${Math.round(humidity)}%\n`;
    context += `- Condition: ${condition}\n`;
    context += `- Wind: ${windSpeed} km/h\n`;
    if (precipitation > 0) context += `- Precipitation: ${precipitation}mm\n`;

    if (weatherData.daily?.length > 0) {
      context += `Next 3 days forecast:\n`;
      weatherData.daily.forEach((day) => {
        context += `  ${day.date}: ${Math.round(day.minTemp)}-${Math.round(day.maxTemp)}°C, Rain chance: ${day.precipChance}%\n`;
      });
    }
  } else {
    context += `\nWeather data unavailable for ${location}. Give season-based advice.\n`;
  }

  // REAL market prices
  if (marketData && marketData.length > 0) {
    context += `\nLive Mandi Prices (recent data):\n`;
    marketData.slice(0, 8).forEach((item) => {
      context += `- ${item.commodity}: ₹${item.modalPrice}/quintal (${item.market}, ${item.state})\n`;
    });
  } else {
    context += `\nMarket price data unavailable. Give approximate current market ranges.\n`;
  }

  return context;
};

// ============================================
// GEMINI API CALL (replaces OpenAI)
// ============================================
const getGeminiResponse = async (question, context, langKey) => {
  const langName = getLangName(langKey);

  const fullPrompt = `${context}

Farmer's question: "${question}"

Please answer in ${langName} with practical farming advice. Keep it short (3-5 sentences) and easy to understand.`;

  const url = `${GEMINI_BASE_URL}?key=${GEMINI_API_KEY}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: fullPrompt }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    console.error('Gemini API Error:', err);
    throw new Error(`Gemini error: ${response.status} - ${err.error?.message || err.message}`);
  }

  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
    getFallbackResponse(langKey, question)
  );
};

// ============================================
// FALLBACK RESPONSES (only used if Gemini fails)
// ============================================
const getFallbackResponse = (langKey, question) => {
  const isHindi = langKey === 'hindi' || langKey === 'hi';
  const isMarathi = langKey === 'marathi' || langKey === 'mr';

  const lowerQ = question.toLowerCase();

  if (
    lowerQ.includes('weather') ||
    lowerQ.includes('mausam') ||
    lowerQ.includes('havaman')
  ) {
    return isMarathi
      ? 'माफ़ करा, हवामान डेटा उपलब्ध नाही. कृपया स्थानिक हवामान तपासा.'
      : isHindi
        ? 'माफ़ कीजिए, अभी मौसम की जानकारी नहीं मिल पाई। कृपया इंटरनेट कनेक्शन जांचें।'
        : 'Weather data unavailable. Please check your internet connection.';
  }

  if (
    lowerQ.includes('market') ||
    lowerQ.includes('mandi') ||
    lowerQ.includes('भाव')
  ) {
    return isMarathi
      ? 'माफ़ करा, बाजार भाव उपलब्ध नाही. स्थानिक मंडी तपासा.'
      : isHindi
        ? 'माफ़ कीजिए, अभी मंडी भाव उपलब्ध नहीं है। स्थानीय मंडी से संपर्क करें।'
        : 'Market prices unavailable. Please check your local mandi.';
  }

  return isMarathi
    ? 'माफ़ करा, सेवा तात्पुरती उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.'
    : isHindi
      ? 'माफ़ कीजिए, अभी सेवा उपलब्ध नहीं है। कृपया दोबारा कोशिश करें।'
      : 'Service temporarily unavailable. Please try again.';
};

// ============================================
// MAIN EXPORT
// ============================================
export const askKALPA = async (
  question,
  farmerData = {},
  langKey = 'hindi',
) => {
  try {
    console.log('KALPA Processing:', { question, langKey });

    const location =
      farmerData?.village ||
      farmerData?.district ||
      farmerData?.city ||
      'Delhi';

    // Fetch real weather + market data in parallel
    const [weatherData, marketData] = await Promise.allSettled([
      getWeatherByCity(location),
      getMarketPrices(),
    ]);

    const weather =
      weatherData.status === 'fulfilled' ? weatherData.value : null;
    const market = marketData.status === 'fulfilled' ? marketData.value : null;

    console.log('Weather:', weather);
    console.log('Market:', market);

    const context = buildContext(
      farmerData,
      langKey,
      weather,
      market,
      location,
    );
    const answer = await getGeminiResponse(question, context, langKey);

    return {
      answer,
      intent: 'ai_response',
      source: 'gemini',
      weatherData: weather,
      marketData: market,
      location,
    };
  } catch (error) {
    console.error('KALPA Error:', error);
    return {
      answer: getFallbackResponse(langKey, question),
      intent: 'fallback',
      error: error.message,
    };
  }
};

