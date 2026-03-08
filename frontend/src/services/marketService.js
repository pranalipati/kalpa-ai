// Market price service - Using mock data for demonstration
// In production, connect to Agmarknet API or your backend

// Mandi locations for major agricultural markets
const MANDI_LOCATIONS = [
  { id: 'azadpur', name: 'Azadpur', city: 'Delhi', state: 'Delhi' },
  { id: 'vashi', name: 'Vashi', city: 'Mumbai', state: 'Maharashtra' },
  { id: 'grain', name: 'Grain Market', city: 'Ahmedabad', state: 'Gujarat' },
  { id: 'bangalore', name: 'Bangalore', city: 'Bangalore', state: 'Karnataka' },
  { id: 'indore', name: 'Indore', city: 'Indore', state: 'Madhya Pradesh' },
  { id: 'nagpur', name: 'Nagpur', city: 'Nagpur', state: 'Maharashtra' },
];

// Crop prices (these would come from a real API in production)
const CROP_PRICES = {
  wheat: {
    name: 'Wheat',
    prices: [
      { mandi: 'Azadpur', price: 2150, unit: 'quintal', change: 1.2 },
      { mandi: 'Indore', price: 2100, unit: 'quintal', change: -0.5 },
      { mandi: 'Ahmedabad', price: 2125, unit: 'quintal', change: 0.8 },
    ],
  },
  soybean: {
    name: 'Soybean',
    prices: [
      { mandi: 'Nagpur', price: 4250, unit: 'quintal', change: 2.1 },
      { mandi: 'Indore', price: 4300, unit: 'quintal', change: 1.8 },
      { mandi: 'Ahmedabad', price: 4180, unit: 'quintal', change: -1.2 },
    ],
  },
  cotton: {
    name: 'Cotton',
    prices: [
      { mandi: 'Nagpur', price: 6800, unit: 'quintal', change: 0.5 },
      { mandi: 'Ahmedabad', price: 6650, unit: 'quintal', change: 1.1 },
      { mandi: 'Mumbai', price: 6900, unit: 'quintal', change: -0.3 },
    ],
  },
  paddy: {
    name: 'Paddy',
    prices: [
      { mandi: 'Bangalore', price: 2800, unit: 'quintal', change: 0.9 },
      { mandi: 'Azadpur', price: 2750, unit: 'quintal', change: 1.5 },
    ],
  },
  maize: {
    name: 'Maize',
    prices: [
      { mandi: 'Indore', price: 1950, unit: 'quintal', change: -0.8 },
      { mandi: 'Nagpur', price: 2000, unit: 'quintal', change: 0.4 },
      { mandi: 'Ahmedabad', price: 1920, unit: 'quintal', change: 1.2 },
    ],
  },
  onion: {
    name: 'Onion',
    prices: [
      { mandi: 'Nashik', price: 1800, unit: 'quintal', change: -2.5 },
      { mandi: 'Ahmedabad', price: 1950, unit: 'quintal', change: 1.8 },
      { mandi: 'Bangalore', price: 2100, unit: 'quintal', change: 3.2 },
    ],
  },
  potato: {
    name: 'Potato',
    prices: [
      { mandi: 'Azadpur', price: 1200, unit: 'quintal', change: 0.3 },
      { mandi: 'Ahmedabad', price: 1150, unit: 'quintal', change: -0.5 },
    ],
  },
  tomato: {
    name: 'Tomato',
    prices: [
      { mandi: 'Bangalore', price: 2500, unit: 'quintal', change: -3.5 },
      { mandi: 'Mumbai', price: 2800, unit: 'quintal', change: 2.1 },
      { mandi: 'Nagpur', price: 2200, unit: 'quintal', change: -1.8 },
    ],
  },
};

export const getMarketPrices = async (cropType = null) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (cropType && CROP_PRICES[cropType]) {
    return CROP_PRICES[cropType];
  }

  // Return all crops if no specific type requested
  return CROP_PRICES;
};

export const getCropList = () => {
  return Object.keys(CROP_PRICES).map((key) => ({
    id: key,
    name: CROP_PRICES[key].name,
  }));
};

export const getTopPrices = async () => {
  const allPrices = [];

  Object.entries(CROP_PRICES).forEach(([key, crop]) => {
    crop.prices.forEach((p) => {
      allPrices.push({
        crop: crop.name,
        ...p,
      });
    });
  });

  // Sort by price and return top 5
  return allPrices.sort((a, b) => b.price - a.price).slice(0, 5);
};

export const getPriceHistory = async (cropType, days = 7) => {
  // Generate mock historical data
  const basePrice = CROP_PRICES[cropType]?.prices[0]?.price || 2000;
  const history = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    // Random variation between -3% and +3%
    const variation = (Math.random() - 0.5) * 0.06;
    const price = Math.round(basePrice * (1 + variation));

    history.push({
      date: date.toISOString().split('T')[0],
      price,
    });
  }

  return history;
};
