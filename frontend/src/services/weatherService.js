// Weather service using Open-Meteo API (free, no API key needed)
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export const getWeatherByLocation = async (latitude, longitude) => {
  try {
    const url = `${WEATHER_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather API failed');

    const data = await response.json();

    return {
      current: {
        temperature: data.current?.temperature_2m || 0,
        humidity: data.current?.relative_humidity_2m || 0,
        windSpeed: data.current?.wind_speed_10m || 0,
        condition: getWeatherCondition(data.current?.weather_code || 0),
      },
      daily: (data.daily?.time || []).slice(0, 5).map((date, i) => ({
        date,
        maxTemp: data.daily?.temperature_2m_max?.[i] || 0,
        minTemp: data.daily?.temperature_2m_min?.[i] || 0,
        precipChance: data.daily?.precipitation_probability_max?.[i] || 0,
        condition: getWeatherCondition(data.daily?.weather_code?.[i] || 0),
      })),
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    return null;
  }
};

// Get weather by city name using geocoding
export const getWeatherByCity = async (cityName) => {
  try {
    // First, geocode the city
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found');
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    const weather = await getWeatherByLocation(latitude, longitude);

    return {
      ...weather,
      location: { name: name, country: country },
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};

// Convert WMO weather code to human-readable condition
const getWeatherCondition = (code) => {
  const conditions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
  };

  return conditions[code] || 'Unknown';
};

// Get weather icon based on condition
export const getWeatherIcon = (condition) => {
  const lowerCondition = condition?.toLowerCase() || '';

  if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
    return '☀️';
  }
  if (lowerCondition.includes('partly') || lowerCondition.includes('cloud')) {
    return '⛅';
  }
  if (
    lowerCondition.includes('overcast') ||
    lowerCondition.includes('cloudy')
  ) {
    return '☁️';
  }
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
    return '🌧️';
  }
  if (lowerCondition.includes('thunder')) {
    return '⛈️';
  }
  if (lowerCondition.includes('snow')) {
    return '❄️';
  }
  if (lowerCondition.includes('fog')) {
    return '🌫️';
  }
  return '🌤️';
};
