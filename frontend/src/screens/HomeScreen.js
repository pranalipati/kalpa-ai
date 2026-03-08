import React, { useEffect, useState } from 'react';
import { smartSpeak, speakHindi } from '../services/pollyService';
import { getLang } from '../languages';
import { getWeatherByCity } from '../services/weatherService';
import logo from '../image/logo1.png';

function HomeScreen({ navigate, farmerData, langKey }) {
  const name = farmerData?.name || 'Farmer';
  const lang = getLang(langKey);
  const [weather, setWeather] = useState(null);

  // Get registered farms - only from onboarding
  const getRegisteredFarms = () => {
    if (farmerData?.farms && farmerData.farms.length > 0) {
      return farmerData.farms;
    }
    return [];
  };

  // Get registered crops - ONLY from farms registered during onboarding
  const getRegisteredCrops = () => {
    let allCropsList = [];
    // Get crops from farms registered during onboarding
    if (farmerData?.farms && farmerData.farms.length > 0) {
      farmerData.farms.forEach((farm) => {
        if (farm.farmCrops) {
          const crops = farm.farmCrops.split(',').map((c) => c.trim());
          allCropsList.push(...crops);
        }
      });
    }
    // Only use main profile crops if NO farms were registered
    if (allCropsList.length === 0 && farmerData?.crops) {
      const crops = farmerData.crops.split(',').map((c) => c.trim());
      allCropsList.push(...crops);
    }
    // Remove duplicates and empty strings
    return [...new Set(allCropsList)].filter(crop => crop && crop.length > 0);
  };

  const registeredFarms = getRegisteredFarms();
  const registeredCrops = getRegisteredCrops();

  useEffect(() => {
    const fetchWeather = async () => {
      const village = farmerData?.village || 'Delhi';
      const weatherData = await getWeatherByCity(village);
      setWeather(weatherData);
    };
    fetchWeather();

    const greeting = langKey === 'hindi' 
      ? `नमस्ते ${name}! आज का मौसम अच्छा है।` 
      : `Namaste ${name}! Today's weather is good.`;
    smartSpeak(greeting, langKey);
  }, []);

  const getAdviceText = () => {
    if (langKey === 'hindi') {
      return 'आज सिंचाई के लिए सुबह 5 से 7 बजे या शाम 4 से 6 बजे का समय सबसे अच्छा है।';
    } else if (langKey === 'marathi') {
      return 'आजचे सिंचनासाठी सकाळी 5 ते 7 किंवा संध्याकाळी 4 ते 6 या वेळ सर्वोत्तम आहे.';
    } else if (langKey === 'kannada') {
      return 'ಇಂದು ನೀರಾವರಿಗೆ ಬೆಳಿಗ್ಗೆ 5ರಿಂದ 7 ಅಥವಾ ಸಂಜೆ 4ರಿಂದ 6 ಗಂಟೆಯ ಸಮಯ ಅತ್ಯುತ್ತಮವಾಗಿದೆ.';
    } else {
      return 'Today for irrigation, morning 5 to 7 AM or evening 4 to 6 PM is the best time.';
    }
  };

  const handleListen = () => {
    smartSpeak(getAdviceText(), langKey);
  };

  const getCropDetails = (crop) => {
    const cropLower = crop.toLowerCase().trim();
    const cropInfo = {
      soybean: { name: { hi: 'सोयाबीन', en: 'Soybean', kn: 'ಸೊಯಾಬೀನ್', mr: 'सोयाबीन', te: 'soyabeenu' }, season: { hi: 'खरीफ', en: 'Kharif', kn: 'ಖರೀಫ್', mr: 'खरीप', te: 'Kharif' } },
      wheat: { name: { hi: 'गेहूं', en: 'Wheat', kn: 'ಗೋಧಿ', mr: 'गहू', te: 'godhuma' }, season: { hi: 'रबी', en: 'Rabi', kn: 'ರಬಿ', mr: 'रब्बी', te: 'Rabi' } },
      rice: { name: { hi: 'धान', en: 'Paddy/Rice', kn: 'ಅಕ್ಕಿ', mr: 'भात', te: 'biyyam' }, season: { hi: 'खरीफ', en: 'Kharif', kn: 'ಖರೀಫ್', mr: 'खरीप', te: 'Kharif' } },
      cotton: { name: { hi: 'कपास', en: 'Cotton', kn: 'ಹತ್ತಿ', mr: 'कापूस', te: 'cotton' }, season: { hi: 'खरीफ', en: 'Kharif', kn: 'ಖರೀಫ್', mr: 'खरीप', te: 'Kharif' } },
      maize: { name: { hi: 'मक्का', en: 'Maize', kn: 'ಮೆಕ್ಕೆಜೋಳ', mr: 'मका', te: 'makka' }, season: { hi: 'खरीफ/रबी', en: 'Kharif/Rabi', kn: 'ಖರೀಫ್/ರಬಿ', mr: 'खरीप/रब्बी', te: 'Kharif-Rabi' } },
      potato: { name: { hi: 'आलू', en: 'Potato', kn: 'ಆಲೂಗಡ್ಡೆ', mr: 'बटाटा', te: 'batata' }, season: { hi: 'रबी', en: 'Rabi', kn: 'ರಬಿ', mr: 'रब्बी', te: 'Rabi' } },
      tomato: { name: { hi: 'टमाटर', en: 'Tomato', kn: 'ಟೊಮೆಟೊ', mr: 'ಟೋಮ್ಯಾಟೋ', te: 'tomato' }, season: { hi: 'सभी मौसम', en: 'All seasons', kn: 'ಎಲ್ಲಾ ಋತುಗಳು', mr: 'सर्व ऋतू', te: 'all seasons' } },
      onion: { name: { hi: 'प्याज', en: 'Onion', kn: 'ಈರುಳ್ಳಿ', mr: 'कांदा', te: 'ullipaya' }, season: { hi: 'रबी', en: 'Rabi', kn: 'ರಬಿ', mr: 'रब्बी', te: 'Rabi' } },
    };
    if (cropInfo[cropLower]) return cropInfo[cropLower];
    for (const key of Object.keys(cropInfo)) {
      if (cropLower.includes(key) || key.includes(cropLower)) return cropInfo[key];
    }
    return { name: { hi: crop, en: crop, kn: crop, mr: crop, te: crop }, season: { hi: 'मौसम', en: 'Season', kn: 'ಋತು', mr: 'हंगाम', te: 'rutuvu' } };
  };

  const getCropName = (crop) => {
    const details = getCropDetails(crop);
    return details.name[langKey] || details.name.en;
  };

  const handleCropListen = (crop) => {
    const details = getCropDetails(crop);
    const cropName = details.name[langKey] || details.name.en;
    const season = details.season[langKey] || details.season.en;
    const text = langKey === 'hindi' ? `${cropName}: मौसम ${season}` : `${cropName}: Season ${season}`;
    smartSpeak(text, langKey);
  };

  const getMarketName = (name) => {
    const translations = {
      'Indore Mandi': { hi: 'इंदौर मंडी', mr: 'इंदौर मंडी', kn: 'ಇಂದೋರ್ ಮಾರ್ಕೆಟ್', te: 'Indore mandi' },
      'Nagpur Mandi': { hi: 'नागपुर मंडी', mr: 'नागपूर मंडी', kn: 'ನಾಗ್ಪುರ್ ಮಾರ್ಕೆಟ್', te: 'Nagpur mandi' },
      'Delhi Mandi': { hi: 'दिल्ली मंडी', mr: 'दिल्ली मंडी', kn: 'ದೆಲ್ಲಿ ಮಾರ್ಕೆಟ್', te: 'Delhi mandi' },
    };
    return translations[name]?.[langKey] || name;
  };

  const openKalpa = () => navigate('kalpa');

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <img src={logo} alt="Kalpa" style={styles.logoImg} />
          <div>
            <div style={styles.greeting}>{lang.ui.goodDay}</div>
            <div style={styles.name}>{name}</div>
          </div>
        </div>
      </div>

      <div style={styles.notifCard}>
        <div style={styles.notifHeader}>
          <span style={styles.notifTitle}>{lang.ui.todayNotif}</span>
        </div>
        <div style={styles.notifText}>
          {langKey === 'english' ? 'Rain expected in evening - stop irrigation' :
           langKey === 'kannada' ? 'ಇಂದು ಸಂಜೆ ಮಳೆ ಸಾಧ್ಯತೆ - ನೀರಾವರಿ ನಿಲ್ಲಿಸಿ' :
           langKey === 'marathi' ? 'आज संध्याकाळी पाऊस शक्य - सिंचन थांबवा' :
           langKey === 'telugu' ? 'ఈరోజు సాయంతరం వర్షం - నీటిపారుదల ఆపండి' :
           'आज शाम बारिश की संभावना - सिंचाई रोक दें'}
        </div>
      </div>

      <div style={styles.kalpaSection}>
        <button style={styles.kalpaBtn} onClick={openKalpa}>
          <div style={styles.kalpaGlow}>
            <img src={logo} alt="KALPA" style={styles.kalpaLogo} />
          </div>
          <div style={styles.kalpaContent}>
            <span style={styles.kalpaTitle}>KALPA</span>
            <span style={styles.kalpaHint}>🌾 {lang.ui.kalpaTagline || 'Your Farming Partner'}</span>
          </div>
          <span style={styles.kalpaArrow}>→</span>
        </button>
      </div>

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <span style={styles.cardTitle}>{lang.ui.todayAdvice}</span>
          <button style={styles.listenBtn} onClick={handleListen}>🔊 {lang.ui.listen}</button>
        </div>
        <div style={styles.adviceText}>
          {langKey === 'english' ? 'Irrigation recommended - morning or evening is best time' :
           langKey === 'kannada' ? 'ನೀರಾವರಿ ಶಿಫಾರಸು - ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆ ಉತ್ತಮ ಸಮಯ' :
           langKey === 'marathi' ? 'सिंचन शिफारस - सकाळ किंवा संध्याकाळ सर्वोत्तम वेळ' :
           langKey === 'telugu' ? 'niravari sammatham - poolu madhya ayanaa vastundam' :
           'सिंचन अनुशंसा - सुबह या शाम का समय सबसे अच्छा है'}
        </div>
      </div>

      {/* My Farms Section - Shows farms registered during onboarding */}
      {registeredFarms.length > 0 && (
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>{lang.ui.farmDetails || 'My Farms'}</span>
            <span style={styles.farmCount}>{registeredFarms.length}</span>
          </div>
          
          {registeredFarms.map((farm, index) => (
            <div key={index} style={styles.farmCard}>
              <div style={styles.farmHeader}>
                <span style={styles.farmNumber}>{index + 1}</span>
                <span style={styles.farmName}>{farm.farmName || `Farm ${index + 1}`}</span>
              </div>
              
              <div style={styles.farmDetails}>
                {farm.farmSize && (
                  <div style={styles.farmRow}>
                    <span style={styles.farmKey}>📐 {lang.ui.farmSize || 'Size'}:</span>
                    <span style={styles.farmValue}>{farm.farmSize}</span>
                  </div>
                )}
                {farm.farmCrops && (
                  <div style={styles.farmRow}>
                    <span style={styles.farmKey}>🌾 {lang.ui.farmsCrops || 'Crops'}:</span>
                    <span style={styles.farmValue}>{farm.farmCrops}</span>
                  </div>
                )}
                {farm.farmSoil && (
                  <div style={styles.farmRow}>
                    <span style={styles.farmKey}>🪨 {lang.ui.soilType || 'Soil'}:</span>
                    <span style={styles.farmValue}>{farm.farmSoil}</span>
                  </div>
                )}
                {farm.farmWater && (
                  <div style={styles.farmRow}>
                    <span style={styles.farmKey}>💧 {lang.ui.waterSource || 'Water'}:</span>
                    <span style={styles.farmValue}>{farm.farmWater}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Registered Crops Section - ONLY shows crops user registered during onboarding */}
      {registeredCrops.length > 0 && (
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>{lang.ui.registeredCrops || 'My Crops'}</span>
            <button style={styles.listenBtn} onClick={() => handleCropListen(registeredCrops[0])}>🔊 {lang.ui.listen}</button>
          </div>
          <div style={styles.cropsContainer}>
            {registeredCrops.map((crop, index) => (
              <div key={index} style={styles.cropItem}>
                <div style={styles.cropIcon}>🌾</div>
                <div style={styles.cropInfo}>
                  <div style={styles.cropName}>{getCropName(crop)}</div>
                  <div style={styles.cropSeason}>{getCropDetails(crop)?.season[langKey] || getCropDetails(crop)?.season.en}</div>
                </div>
                <button style={styles.cropListenBtn} onClick={() => handleCropListen(crop)}>🔊</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Market Prices - Default prices for common crops */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>{lang.ui.mandiPrice}</div>
        
        <div style={styles.mandiItem}>
          <div>
            <div style={styles.cropName}>{getCropName('soybean')}</div>
            <div style={styles.marketName}>{getMarketName('Indore Mandi')}</div>
          </div>
          <div style={styles.priceSection}>
            <div style={styles.price}>₹4,250</div>
            <div style={styles.priceUnit}>{lang.ui.perQuintal}</div>
          </div>
        </div>

        <div style={styles.mandiItem}>
          <div>
            <div style={styles.cropName}>{getCropName('cotton')}</div>
            <div style={styles.marketName}>{getMarketName('Nagpur Mandi')}</div>
          </div>
          <div style={styles.priceSection}>
            <div style={styles.price}>₹6,800</div>
            <div style={styles.priceUnit}>{lang.ui.perQuintal}</div>
          </div>
        </div>

        <div style={styles.mandiItem}>
          <div>
            <div style={styles.cropName}>{getCropName('wheat')}</div>
            <div style={styles.marketName}>{getMarketName('Delhi Mandi')}</div>
          </div>
          <div style={styles.priceSection}>
            <div style={styles.price}>₹2,100</div>
            <div style={styles.priceUnit}>{lang.ui.perQuintal}</div>
          </div>
        </div>

        <button style={styles.moreCropsBtn} onClick={openKalpa}>
          📊 {lang.ui.exploreCrops || 'View More Prices'} →
        </button>
      </div>
      <div style={{ height: 80 }} />
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', backgroundColor: '#F5F5F5', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  header: { backgroundColor: '#2E7D32', padding: '20px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoImg: { width: '44px', height: '44px', borderRadius: '10px', objectFit: 'contain' },
  greeting: { fontSize: '12px', color: 'rgba(255,255,255,0.8)' },
  name: { fontSize: '18px', fontWeight: '600', color: 'white' },
  notifCard: { margin: '16px', backgroundColor: '#FFF3E0', borderRadius: '12px', padding: '16px', borderLeft: '4px solid #FF9800' },
  notifHeader: { marginBottom: '4px' },
  notifTitle: { fontSize: '13px', fontWeight: '600', color: '#E65100' },
  notifText: { fontSize: '14px', color: '#333' },
  kalpaSection: { margin: '0 16px 16px' },
  kalpaBtn: { width: '100%', backgroundColor: '#1B5E20', border: 'none', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer' },
  kalpaGlow: { width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(76, 175, 80, 0.4), 0 0 30px rgba(76, 175, 80, 0.2)' },
  kalpaLogo: { width: 36, height: 36, borderRadius: 8, objectFit: 'contain' },
  kalpaContent: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flex: 1 },
  kalpaTitle: { color: 'white', fontSize: 18, fontWeight: 700 },
  kalpaHint: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  kalpaArrow: { color: 'white', fontSize: 24, fontWeight: 700 },
  card: { margin: '0 16px 12px', backgroundColor: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  cardTitle: { fontSize: '15px', fontWeight: '600', color: '#333' },
  listenBtn: { border: '1px solid #2E7D32', borderRadius: '6px', padding: '6px 12px', color: '#2E7D32', fontSize: '12px', fontWeight: '500', cursor: 'pointer', backgroundColor: 'white', display: 'flex', alignItems: 'center', gap: '4px' },
  adviceText: { fontSize: '14px', color: '#555', lineHeight: '1.5' },
  farmCount: { background: '#2E7D32', color: 'white', padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 },
  farmCard: { background: '#f8f9fa', borderRadius: 10, padding: 14, marginBottom: 10, border: '1px solid #e0e0e0' },
  farmHeader: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 },
  farmNumber: { width: 28, height: 28, borderRadius: '50%', background: '#2E7D32', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700 },
  farmName: { fontSize: 16, fontWeight: 700, color: '#1a1a1a' },
  farmDetails: { paddingLeft: 38 },
  farmRow: { display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #eee' },
  farmKey: { fontSize: 13, color: '#666' },
  farmValue: { fontSize: 13, fontWeight: 600, color: '#1a1a1a' },
  cropsContainer: { display: 'flex', flexDirection: 'column', gap: '8px' },
  cropItem: { display: 'flex', alignItems: 'center', padding: '12px', backgroundColor: '#F5F5F5', borderRadius: '8px', gap: '12px' },
  cropIcon: { fontSize: '24px' },
  cropInfo: { flex: 1 },
  cropName: { fontSize: '14px', fontWeight: '600', color: '#333' },
  cropSeason: { fontSize: '12px', color: '#666', marginTop: '2px' },
  cropListenBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '4px', opacity: 0.7 },
  mandiItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F0F0F0' },
  marketName: { fontSize: '12px', color: '#666' },
  priceSection: { textAlign: 'right' },
  price: { fontSize: '15px', fontWeight: '700', color: '#2E7D32' },
  priceUnit: { fontSize: '10px', color: '#666' },
  moreCropsBtn: { width: '100%', marginTop: 16, padding: '12px 16px', backgroundColor: '#E8F5E9', border: '1px solid #4CAF50', borderRadius: 8, color: '#2E7D32', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
};

export default HomeScreen;

