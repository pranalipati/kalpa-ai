import React, { useState, useEffect } from 'react';
import { getLang } from '../languages';
import { smartSpeak, speakHindi } from '../services/pollyService';
import { getIncomeDetails } from '../services/openaiService';
import { isSpeechSupported, startListening, stopListening } from '../services/speechService';
import logo from '../image/logo1.png';

function IncomeScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const [selectedIncome, setSelectedIncome] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [recognition, setRecognition] = useState(null);

  const farmerCrops = farmerData?.farms?.map((farm, index) => ({
    farmName: farm.farmName || `Farm ${index + 1}`,
    crop: farm.cropName || farm.crop || farm.crops || null,
    size: farm.farmSize || farm.size || null,
    location: farm.location || farm.village || null,
  })).filter(f => f.crop) || [];

  const incomes = [
    {
      id: 'mushroom',
      hi: 'मशरूम खेती',
      kn: 'ಅಣಬೆ ಕೃಷಿ',
      mr: 'मशरूम शेती',
      te: 'पुट्टगोड्गుల వ్యవ�ాయం',
      en: 'Mushroom Farming',
      amount: '₹15,000-25,000/month',
      invest: '₹5,000-10,000',
      effort: 'medium',
      icon: '🍄',
      steps: {
        hi: [
          { title: 'तैयारी', desc: 'भूसे को 2-3 घंटे भिगोएं और निचोड़ लें', icon: '💧' },
          { title: 'बीज', desc: 'मशरूम स्पॉन (बीज) 500 ग्राम लें', icon: '🌱' },
          { title: 'मिश्रण', desc: 'भूसे में बीज मिलाएं और थैले में भरें', icon: '📦' },
          { title: 'रखरखाव', desc: '25-30°C तापमान और 80% नमी रखें', icon: '🌡️' },
          { title: 'कटाई', desc: '25-30 दिन में कटाई शुरू होगी', icon: '✂️' }
        ],
        mr: [
          { title: 'तयारी', desc: 'भुसा 2-3 तास भिजवा आणि पाणी काढा', icon: '💧' },
          { title: 'बीज', desc: 'मशरूम स्पॉन 500 ग्राम घ्या', icon: '🌱' },
          { title: 'मिश्रण', desc: 'भुसात बीज मिसवा आणि पिशवीत भरा', icon: '📦' },
          { title: 'राखण', desc: '25-30°C तापमान आणि 80% ओलावा ठेवा', icon: '🌡️' },
          { title: 'कापणी', desc: '25-30 दिवसात कापणी सुरू होईल', icon: '✂️' }
        ],
        kn: [
          { title: 'ಸಿದ್ಧತೆ', desc: 'ಹುಲ್ಲನ್ನು 2-3 ಗಂಟೆ ನೆನೆಸಿ ತೆಗೆದುಕೊಳ್ಳಿರಿ', icon: '💧' },
          { title: 'ಬೀಜ', desc: '500ಗ್ರಾಂ ಅಣಬೆ ಸ್ಪಾನ್ ತೆಗೆದುಕೊಳ್ಳಿರಿ', icon: '🌱' },
          { title: 'ಮಿಶ್ರಣ', desc: 'ಬೀಜವನ್ನು ಹುಲ್ಲಿನೊಂದಿಗೆ ಮಿಶ್ರ ಮಾಡಿ ಚೀಲದಲ್ಲಿ ತುಂಬಿರಿ', icon: '📦' },
          { title: 'ನಿರ್ವಹಣೆ', desc: '25-30°C ತಾಪಮಾನ ಮತ್ತು 80% ಆರ್ದ್ರತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿರಿ', icon: '🌡️' },
          { title: 'ಕೊಯ್ಲು', desc: '25-30 ದಿನಗ್ಲಳಲಿ ಕೊಯ್ಲು ಪ್ರಾರಂಭವಾಗುತ್ತದೆ', icon: '✂️' }
        ],
        en: [
          { title: 'Preparation', desc: 'Soak straw for 2-3 hours and drain', icon: '💧' },
          { title: 'Spawn', desc: 'Take 500g mushroom spawn seeds', icon: '🌱' },
          { title: 'Mixing', desc: 'Mix spawn with straw and fill bags', icon: '📦' },
          { title: 'Maintenance', desc: 'Maintain 25-30°C temp and 80% humidity', icon: '🌡️' },
          { title: 'Harvest', desc: 'Harvesting starts in 25-30 days', icon: '✂️' }
        ]
      }
    },
    {
      id: 'vermicompost',
      hi: 'वर्मी कम्पोस्ट',
      kn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ',
      mr: 'गांडूळ खत',
      te: 'वर्मी कम्पोस्ट్',
      en: 'Vermicompost',
      amount: '₹8,000-12,000/month',
      invest: '₹2,000-5,000',
      effort: 'low',
      icon: '🪱',
      steps: {
        hi: [
          { title: 'बिस्तर', desc: 'गोबर की खाद 6 इंच मोटी बनाएं', icon: '🛏️' },
          { title: 'कीड़े', desc: '1000 लाल केंचुए देशी लें', icon: '🪱' },
          { title: 'खाद', desc: 'सब्जी की कचड़ी, गोबर धीरे-धीरे डालें', icon: '🥬' },
          { title: 'पानी', desc: 'नमी 40-50% बनाए रखें', icon: '💧' },
          { title: 'कटाई', desc: '45-60 दिन में तैयार खाद निकालें', icon: '✂️' }
        ],
        mr: [
          { title: 'विस्तार', desc: 'शेणाचे 6 इंच जाडीचे बिस्तार करा', icon: '🛏️' },
          { title: 'किडे', desc: '1000 लाल केंचुए घ्या', icon: '🪱' },
          { title: 'खत', desc: 'भाजीचे कचरा, शेणा थोडक्यात टाका', icon: '🥬' },
          { title: 'पाणी', desc: 'ओलावा 40-50% ठेवा', icon: '💧' },
          { title: 'कापणी', desc: '45-60 दिवसात तयार खत काढा', icon: '✂️' }
        ],
        kn: [
          { title: 'ಹಾಸು', desc: '6 ಇಂಚು ದಪ್ಪನಾದ ಗೊಬ್ಬರದ ಹಾಸು ಮಾಡಿ', icon: '🛏️' },
          { title: 'ಹುಳುಗಳು', desc: '1000 ಕೆಂಪು ಹುಳುಗಳನ್ನು ಪಡೆದುಕೊಳ್ಳಿರಿ', icon: '🪱' },
          { title: 'ಗೊಬ್ಬರ', desc: 'ತರಕಾರಿ ತ್ಯಾಜ್ಯ, ಹೇಸಿಗೆಯನ್ನು ಕ್ರಮೇಣ ಸೇರಿಸಿ', icon: '🥬' },
          { title: 'ನೀರು', desc: '40-50% ಆರ್ದ್ರತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿರಿ', icon: '💧' },
          { title: 'ಕೊಯ್ಲು', desc: '45-60 ದಿನಗಳಲ್ಲಿ ಸಿದ್ಧವಾದ ಗೊಬ್ಬರವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿರಿ', icon: '✂️' }
        ],
        en: [
          { title: 'Bed', desc: 'Make 6 inch bed of farmyard manure', icon: '🛏️' },
          { title: 'Worms', desc: 'Get 1000 indigenous red earthworms', icon: '🪱' },
          { title: 'Feed', desc: 'Add vegetable waste, cow dung gradually', icon: '🥬' },
          { title: 'Water', desc: 'Maintain 40-50% moisture', icon: '💧' },
          { title: 'Harvest', desc: 'Extract ready compost in 45-60 days', icon: '✂️' }
        ]
      }
    },
    {
      id: 'poultry',
      hi: 'पोल्ट्री',
      kn: 'ಕೋಳಿ ಸಾಕಣೆ',
      mr: 'कुक्कुटपालन',
      te: 'पोल्ट्री',
      en: 'Poultry',
      amount: '₹5,000-8,000/month',
      invest: '₹8,000-15,000',
      effort: 'medium',
      icon: '🐔',
      steps: {
        hi: [
          { title: 'शेड', desc: '100 चूजों के लिए 10x10 फीट शेड बनाएं', icon: '🏠' },
          { title: 'चूजे', desc: 'प्रतिरोधी नस्ल के चूजे खरीदें', icon: '🐣' },
          { title: 'दाना', desc: 'शुरुआत में क्रम्बल दाना, बाद में दाना', icon: '🌾' },
          { title: 'टीकाकरण', desc: '7, 14, 21 दिन पर टीके लगवाएं', icon: '💉' },
          { title: 'बिक्री', desc: '45-50 दिन में 2-2.5 किलो वजन पर बेचें', icon: '💰' }
        ],
        mr: [
          { title: 'शेड', desc: '100 पिल्लांसाठी 10x10 फूट शेड बनवा', icon: '🏠' },
          { title: 'पिल्ले', desc: 'रोगप्रतिकारक नस्लीची पिल्ले विकत घ्या', icon: '🐣' },
          { title: 'धान्य', desc: 'सुरुवातीला क्रम्बल धान्य, नंतर सामान्य धान्य', icon: '🌾' },
          { title: 'लसीकरण', desc: '7, 14, 21 दिवशी लसीकरण करवा', icon: '💉' },
          { title: 'विक्री', desc: '45-50 दिवसात 2-2.5 किलो वजनाला विका', icon: '💰' }
        ],
        kn: [
          { title: 'ಶೆಡ್', desc: '100 ಕೋಳಿ ಮರಿಗಳಿಗಾಗಿ 10x10 ಅಡಿ ಶೆಡ್ ಮಾಡಿ', icon: '🏠' },
          { title: 'ಮರಿಗಳು', desc: 'ರೋಗ ನಿರೋಧಕ ತಳಿಯ ಮರಿಗಳನ್ನು ಖರೀದಿ ಮಾಡಿ', icon: '🐣' },
          { title: 'ತುಂಬುವಿಕೆ', desc: 'ಶುರುವಿನಲ್ಲಿ ಕ್ರಂಬಲ್ ಫೀಡ್, ನಂತರ ಸಾಮಾನ್ಯ ಫೀಡ್', icon: '🌾' },
          { title: 'ಲಸಿಕೆ', desc: '7, 14, 21 ದಿನಗಳಲ್ಲಿ ಲಸಿಕೆ ಹಾಕಿಸಿ', icon: '💉' },
          { title: 'ಮಾರಾಟ', desc: '45-50 ದಿನಗಳಲ್ಲಿ 2-2.5 ಕೆಜಿ ತೂಕದಲ್ಲಿ ಮಾರಾಟ ಮಾಡಿ', icon: '💰' }
        ],
        en: [
          { title: 'Shed', desc: 'Build 10x10 feet shed for 100 chicks', icon: '🏠' },
          { title: 'Chicks', desc: 'Buy disease-resistant breed chicks', icon: '🐣' },
          { title: 'Feed', desc: 'Start with crumb feed, then normal feed', icon: '🌾' },
          { title: 'Vaccination', desc: 'Get vaccinations on days 7, 14, 21', icon: '💉' },
          { title: 'Sell', desc: 'Sell at 45-50 days when weight is 2-2.5kg', icon: '💰' }
        ]
      }
    },
    {
      id: 'oilseeds',
      hi: 'तेल बीज',
      kn: 'ಎಣ್ಣೆ ಬೀಜಗಳು',
      mr: 'तेलबिया',
      te: 'नूनె బీజాలు',
      en: 'Oil Seeds',
      amount: '₹6,000-10,000/month',
      invest: '₹3,000-6,000',
      effort: 'low',
      icon: '🌻',
      steps: {
        hi: [
          { title: 'जमीन', desc: 'बलुई दोमट जमीन चुनें', icon: '🌱' },
          { title: 'बीज', desc: 'सरसों/मूंगफली का बीज 8-10 किलो/एकर', icon: '🌰' },
          { title: 'बुवाई', desc: 'पंक्ति में 30 सेमी दूरी पर बोएं', icon: '🌾' },
          { title: 'सिंचाई', desc: 'जरूरत पड़ने पर हल्की सिंचाई करें', icon: '💧' },
          { title: 'कटाई', desc: '90-120 दिन में कटाई करें', icon: '✂️' }
        ],
        mr: [
          { title: 'जमीन', desc: 'वाळूची माती निवडा', icon: '🌱' },
          { title: 'बीज', desc: 'मोहरी/भुईमुगाचे बीज 8-10 किलो/एकर', icon: '🌰' },
          { title: 'पेरणी', desc: '30 सेमी अंतराने पेरणी करा', icon: '🌾' },
          { title: 'सिंचन', desc: 'गरज असल्यास हलके सिंचन करा', icon: '💧' },
          { title: 'कापणी', desc: '90-120 दिवसात कापणी करा', icon: '✂️' }
        ],
        kn: [
          { title: 'ಭೂಮಿ', desc: 'ಮರಳಿನ ಮಣ್ಣನ್ನು ಆಯ್ಕೆ ಮಾಡಿ', icon: '🌱' },
          { title: 'ಬೀಜ', desc: '8-10ಕೆಜಿ ಸಾಸಿವೆ/ಕಡಲೆ ಬೀಜ/ಎಕರೆ', icon: '🌰' },
          { title: 'ಬಿತ್ತನೆ', desc: '30ಸೆಂಟಿ ಮೀಟರ್ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿರಿ', icon: '🌾' },
          { title: 'ನೀರಾವರಿ', desc: 'ಅಗತ್ಯವಿದ್ದರೆ ಲಘು ನೀರಾವರಿ ಮಾಡಿ', icon: '💧' },
          { title: 'ಕೊಯ್ಲು', desc: '90-120 ದಿನಗಳಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ', icon: '✂️' }
        ],
        en: [
          { title: 'Land', desc: 'Select sandy loam soil', icon: '🌱' },
          { title: 'Seeds', desc: 'Use 8-10kg mustard/groundnut seeds/acre', icon: '🌰' },
          { title: 'Sowing', desc: 'Sow in rows with 30cm spacing', icon: '🌾' },
          { title: 'Irrigation', desc: 'Light irrigation when needed', icon: '💧' },
          { title: 'Harvest', desc: 'Harvest in 90-120 days', icon: '✂️' }
        ]
      }
    },
    {
      id: 'beekeeping',
      hi: 'मधुमक्षा पालन',
      kn: 'ಮಧುಮೇಖಲಾ ಸಾಕಣೆ',
      mr: 'मधुमक्षा पालन',
      te: 'తుమ్మెక్క',
      en: 'Beekeeping',
      amount: '₹10,000-20,000/month',
      invest: '₹5,000-8,000',
      effort: 'low',
      icon: '🐝',
      steps: {
        hi: [
          { title: 'डब्बे', desc: '2-4 बक्से/मधुमक्षा पालन शुरू करें', icon: '📦' },
          { title: 'मधुमक्षाएं', desc: 'स्वस्थ मधुमक्षा परिवार खरीदें', icon: '🐝' },
          { title: 'स्थान', desc: 'फूलों वाले स्थान, छायादार जगह चुनें', icon: '🌳' },
          { title: 'दाना', desc: 'फूल न होने पर चीनी का घोल दें', icon: '🍬' },
          { title: 'शहद', desc: '80% भरने पर शहद निकालें', icon: '🍯' }
        ],
        mr: [
          { title: 'पेटी', desc: '2-4 पेट्या प्रारंभ करा', icon: '📦' },
          { title: 'मधमाश्या', desc: 'निरोगी मधमाश्या कुटुंब विकत घ्या', icon: '🐝' },
          { title: 'जागा', desc: 'फुलांची जागा, सावलीची जागा निवडा', icon: '🌳' },
          { title: 'धान्य', desc: 'फुले नसल्यास साखरेचे द्रावण द्या', icon: '🍬' },
          { title: 'मध', desc: '80% भरल्यास मध काढा', icon: '🍯' }
        ],
        kn: [
          { title: 'ಪೆಟ್ಟಿಗೆಗಳು', desc: '2-4 ಬಾಕ್ಸ್‌ಗಳೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ', icon: '📦' },
          { title: 'ಜೇನು', desc: 'ಆರೋಗ್ಯಕರ ಜೇನು ಸಾಮಾನ್ಯ ಕುಟುಂಬಗಳನ್ನು ಖರೀದಿ ಮಾಡಿ', icon: '🐝' },
          { title: 'ಸ್ಥಳ', desc: 'ಹೂಬಿಡುವ ಪ್ರದೇಶ, ನೆರಳಿನ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ', icon: '🌳' },
          { title: 'ತುಂಬುವಿಕೆ', desc: 'ಹೂಗಳು ಇಲ್ಲದಿದ್ದರೆ ಸಕ್ಕರೆ ದ್ರಾವಣವನ್ನು ನೀಡಿ', icon: '🍬' },
          { title: 'ಜೇನು', desc: '80% ತುಂದಿದಾಗ ಜೇನುತುಪ್ಪವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿರಿ', icon: '🍯' }
        ],
        en: [
          { title: 'Boxes', desc: 'Start with 2-4 beekeeping boxes', icon: '📦' },
          { title: 'Bees', desc: 'Buy healthy bee colonies', icon: '🐝' },
          { title: 'Location', desc: 'Choose flowering area with shade', icon: '🌳' },
          { title: 'Feed', desc: 'Give sugar solution when flowers absent', icon: '🍬' },
          { title: 'Honey', desc: 'Extract honey when 80% filled', icon: '🍯' }
        ]
      }
    },
    {
      id: 'goat',
      hi: 'बकरी पालन',
      kn: 'ಕುರಿ ಸಾಕಣೆ',
      mr: 'बकरी पालन',
      te: 'গোrrత',
      en: 'Goat Farming',
      amount: '₹8,000-15,000/month',
      invest: '₹10,000-20,000',
      effort: 'medium',
      icon: '🐐',
      steps: {
        hi: [
          { title: 'शेड', desc: '5-6 बकरियों के लिए 10x12 फीट शेड', icon: '🏠' },
          { title: 'बकरियां', desc: 'जमुनापारी/बोइर नस्ल लें', icon: '🐐' },
          { title: 'चारा', desc: 'सुबह-शाम घास, दोपहर दाना', icon: '🌾' },
          { title: 'पानी', desc: 'साफ पानी हर समय उपलब्ध रखें', icon: '💧' },
          { title: 'बिक्री', desc: '8-10 महीने में 25-30 किलो पर बेचें', icon: '💰' }
        ],
        mr: [
          { title: 'शेड', desc: '5-6 बकऱ्यांसाठी 10x12 फूट शेड', icon: '🏠' },
          { title: 'बकर्या', desc: 'जमुनापारी/बोअर नस्ल घ्या', icon: '🐐' },
          { title: 'चारा', desc: 'सकाळ-संध्याकाळी गवत, दुपारी धान्य', icon: '🌾' },
          { title: 'पाणी', desc: 'स्वच्छ पाणी नेहमी उपलब्ध ठेवा', icon: '💧' },
          { title: 'विक्री', desc: '8-10 महिन्यात 25-30 किलो वजनाला विका', icon: '💰' }
        ],
        kn: [
          { title: 'ಶೆಡ್', desc: '5-6 ಕುರಿಗಳಿಗಾಗಿ 10x12 ಅಡಿ ಶೆಡ್', icon: '🏠' },
          { title: 'ಕುರಿಗಳು', desc: 'ಜಮುನಾಪಾರಿ/ಬೋರ್ ತಳಿಯನ್ನು ಪಡೆದುಕೊಳ್ಳಿರಿ', icon: '🐐' },
          { title: 'ಮೇವು', desc: 'ಮುಂಜಾನೆ-ಸಂಜೆ ಹುಲ್ಲು, ಮಧ್ಯಾಹ್ನ ತುಂಬುವಿಕೆ', icon: '🌾' },
          { title: 'ನೀರು', desc: 'ಸ್ವಚ್ಛವಾದ ನೀರನ್ನು ಯಾವಾಗಲೂ ಲಭ್ಯವಾಗಿಸಿ', icon: '💧' },
          { title: 'ಮಾರಾಟ', desc: '8-10 ತಿಂಗಳಿನಲ್ಲಿ 25-30 ಕೆಜಿಗೆ ಮಾರಾಟ ಮಾಡಿ', icon: '💰' }
        ],
        en: [
          { title: 'Shed', desc: '10x12 feet shed for 5-6 goats', icon: '🏠' },
          { title: 'Goats', desc: 'Get Jamunapari/Boer breed', icon: '🐐' },
          { title: 'Feed', desc: 'Grass morning-evening, concentrate noon', icon: '🌾' },
          { title: 'Water', desc: 'Keep clean water available always', icon: '💧' },
          { title: 'Sell', desc: 'Sell at 8-10 months when 25-30kg', icon: '💰' }
        ]
      }
    },
    {
      id: 'fish',
      hi: 'मछली पालन',
      kn: 'ಮೀನು ಸಾಕಣೆ',
      mr: 'मासे पालन',
      te: 'चेपలు',
      en: 'Fish Farming',
      amount: '₹12,000-18,000/month',
      invest: '₹15,000-25,000',
      effort: 'medium',
      icon: '🐟',
      steps: {
        hi: [
          { title: 'तालाब', desc: '1/4 से 1 एकड़ तालाब खोदें', icon: '🏊' },
          { title: 'चूना', desc: 'प्रति एकड़ 200 किलो चूना डालें', icon: '🪨' },
          { title: 'मछली', desc: 'रोहू/कतला 1000-1500 प्रति एकड़', icon: '🐟' },
          { title: 'दाना', desc: 'प्रतिदिन वजन का 3-5% दाना', icon: '🌾' },
          { title: 'कटाई', desc: '8-12 महीने में 1-1.5 किलो पर निकालें', icon: '✂️' }
        ],
        mr: [
          { title: 'तलाव', desc: '1/4 ते 1 एकर तलाव खोदा', icon: '🏊' },
          { title: 'चुना', desc: 'प्रति एकर 200 किलो चुना टाका', icon: '🪨' },
          { title: 'मासे', desc: 'रोहू/कातला 1000-1500 प्रति एकर', icon: '🐟' },
          { title: 'धान्य', desc: 'प्रतिदिन वजनाचे 3-5% धान्य', icon: '🌾' },
          { title: 'कापणी', desc: '8-12 महिन्यात 1-1.5 किलोवर काढा', icon: '✂️' }
        ],
        kn: [
          { title: 'ಕೆರೆ', desc: '1/4 ರಿಂದ 1 ಎಕರೆ ಕೆರೆ ಅಗೆಯಿರಿ', icon: '🏊' },
          { title: 'ಸುಣ್ಣ', desc: 'ಪ್ರತಿ ಎಕರೆಗೆ 200 ಕೆಜಿ ಸುಣ್ಣ ಹಾಕಿರಿ', icon: '🪨' },
          { title: 'ಮೀನು', desc: 'ರೋಹು/ಕತ್ಲಾ 1000-1500 ಪ್ರತಿ ಎಕರೆ', icon: '🐟' },
          { title: 'ತುಂಬುವಿಕೆ', desc: 'ಪ್ರತಿದಿನ ತೂಕದ 3-5% ಆಹಾರ', icon: '🌾' },
          { title: 'ಕೊಯ್ಲು', desc: '8-12 ತಿಂಗಳಿನಲ್ಲಿ 1-1.5 ಕೆಜಿಗೆ ಕೊಯ್ಲು ಮಾಡಿ', icon: '✂️' }
        ],
        en: [
          { title: 'Pond', desc: 'Dig pond of 1/4 to 1 acre', icon: '🏊' },
          { title: 'Lime', desc: 'Apply 200kg lime per acre', icon: '🪨' },
          { title: 'Fish', desc: 'Stock 1000-1500 Rohu/Catla per acre', icon: '🐟' },
          { title: 'Feed', desc: 'Give 3-5% body weight feed daily', icon: '🌾' },
          { title: 'Harvest', desc: 'Harvest at 8-12 months when 1-1.5kg', icon: '✂️' }
        ]
      }
    },
    {
      id: 'vegetable',
      hi: 'सब्जी खेती',
      kn: 'ತರಕಾರಿ ಬೆಳೆ',
      mr: 'भाजीपालन',
      te: 'కూరగాటల',
      en: 'Vegetable Farming',
      amount: '₹10,000-20,000/month',
      invest: '₹5,000-10,000',
      effort: 'high',
      icon: '🥬',
      steps: {
        hi: [
          { title: 'जमीन', desc: 'सब्जी के लिए उपजाऊ जमीन तैयार करें', icon: '🌱' },
          { title: 'बीज', desc: 'टमाटर, भिंडी, प्याज के बीज लें', icon: '🌰' },
          { title: 'रोपण', desc: '30-45 सेमी दूरी पर पौधे लगाएं', icon: '🌿' },
          { title: 'देखभाल', desc: 'नियमित पानी, कीट से बचाव', icon: '💧' },
          { title: 'कटाई', desc: '60-90 दिन में कटाई शुरू', icon: '✂️' }
        ],
        mr: [
          { title: 'जमीन', desc: 'भाजीसाठी सुपीक जमीन तयार करा', icon: '🌱' },
          { title: 'बीज', desc: 'टोमॅटो, भेंडी, कांद्याचे बीज घ्या', icon: '🌰' },
          { title: 'लागवड', desc: '30-45 सेमी अंतराने रोपे लावा', icon: '🌿' },
          { title: 'काळजी', desc: 'नियमित पाणी, कीटांपासून संरक्षण', icon: '💧' },
          { title: 'कापणी', desc: '60-90 दिवसात कापणी सुरू', icon: '✂️' }
        ],
        kn: [
          { title: 'ಭೂಮಿ', desc: 'ತರಕಾರಿಗಾಗಿ ಫಲವತ್ತಾದ ಮಣ್ಣನ್ನು ಸಿದ್ಧಮಾಡಿ', icon: '🌱' },
          { title: 'ಬೀಜ', desc: 'ಟೊಮೇಟೊ, ಬೆಂಡೆ, ಈರುಳ್ಳಿ ಬೀಜಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿರಿ', icon: '🌰' },
          { title: 'ನೆಟ್ಟುಗೆ', desc: '30-45 ಸೆಂಟಿಮೀಟರ್ ಅಂತರದಲ್ಲಿ ಸಸಿಗಳನ್ನು ನಾಟಿಸಿ', icon: '🌿' },
          { title: 'ನೋಡಿಕೊಳ್ಳುವಿಕೆ', desc: 'ನಿಯಮಿತ ನೀರಾವರಿ, ಕೀಟಗಳಿಂದ ರಕ್ಷಣೆ', icon: '💧' },
          { title: 'ಕೊಯ್ಲು', desc: '60-90 ದಿನಗಳಲ್ಲಿ ಕೊಯ್ಲು ಪ್ರಾರಂಭ', icon: '✂️' }
        ],
        en: [
          { title: 'Land', desc: 'Prepare fertile soil for vegetables', icon: '🌱' },
          { title: 'Seeds', desc: 'Get seeds of tomato, okra, onion', icon: '🌰' },
          { title: 'Planting', desc: 'Plant seedlings 30-45cm apart', icon: '🌿' },
          { title: 'Care', desc: 'Regular water, protect from pests', icon: '💧' },
          { title: 'Harvest', desc: 'Harvesting starts in 60-90 days', icon: '✂️' }
        ]
      }
    },
  ];

  const getIncomeName = (item) => {
    if (langKey === 'kannada') return item.kn;
    if (langKey === 'marathi') return item.mr;
    if (langKey === 'telugu') return item.te;
    if (langKey === 'english') return item.en;
    return item.hi;
  };

  const getSteps = (income) => {
    if (income.steps) {
      if (langKey === 'marathi' && income.steps.mr) return income.steps.mr;
      if (langKey === 'kannada' && income.steps.kn) return income.steps.kn;
      if (langKey === 'english' && income.steps.en) return income.steps.en;
    }
    return income.steps?.hi || income.steps?.en || [];
  };

  const getStepsForSpeaking = (income) => {
    const steps = getSteps(income);
    const stepTexts = steps.map((s, i) => `Step ${i + 1}: ${s.title}. ${s.desc}`);
    return stepTexts.join('. ');
  };

  const startListeningHandler = async () => {
    if (listening) return;
    if (!isSpeechSupported()) {
      alert('Speech not supported. Please use Chrome or Edge browser.');
      return;
    }
    setListening(true);
    setHeard('');
    const langCodeMap = {
      english: 'en',
      hindi: 'hi',
      kannada: 'kn',
      marathi: 'mr',
      telugu: 'te',
    };
    const speechLang = langCodeMap[langKey] || 'hi';
    try {
      const rec = startListening(
        speechLang,
        (transcript, isFinal) => {
          setHeard(transcript);
          if (isFinal) {
            setListening(false);
            handleSearch(transcript);
          }
        },
        (error) => {
          console.error('Speech error:', error);
          setListening(false);
        },
        () => { setListening(false); }
      );
      setRecognition(rec);
    } catch (e) {
      console.error('Failed to start speech:', e);
      setListening(false);
    }
  };

  const stopListeningHandler = () => {
    if (recognition) {
      stopListening(recognition);
      setRecognition(null);
    }
    setListening(false);
  };

  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();
    const match = incomes.find(income => {
      const names = [
        income.hi.toLowerCase(),
        income.kn.toLowerCase(),
        income.mr.toLowerCase(),
        income.te.toLowerCase(),
        income.en.toLowerCase()
      ];
      return names.some(name => name.includes(lowerQuery) || lowerQuery.includes(name));
    });
    if (match) {
      handleIncomeClick(match);
    } else {
      alert(langKey === 'hindi' ? 'कोई मैच नहीं मिला' : 'No match found');
    }
  };

  const handleIncomeClick = async (income) => {
    setSelectedIncome(income);
    setLoading(true);
    setDetails(null);
    try {
      const incomeName = getIncomeName(income);
      const detailedInfo = await getIncomeDetails(incomeName, langKey);
      setDetails(detailedInfo);
    } catch (error) {
      console.error('Error getting details:', error);
    }
    setLoading(false);
  };

  const handleSpeakDetails = () => {
    if (details) smartSpeak(details, langKey);
  };

  const handleSpeakSteps = () => {
    if (selectedIncome) {
      const stepsText = getStepsForSpeaking(selectedIncome);
      smartSpeak(stepsText, langKey);
    }
  };

  const handleBack = () => {
    setSelectedIncome(null);
    setDetails(null);
  };

  const getStepText = () => {
    if (langKey === 'marathi') return 'चरण दर चरण मार्गदर्शन';
    if (langKey === 'kannada') return 'ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶನ';
    if (langKey === 'english') return 'Step by Step Guide';
    return 'चरण-दर-चरण मार्गदर्शन';
  };

  const getListenStepsText = () => {
    if (langKey === 'marathi') return 'चरण ऐका';
    if (langKey === 'kannada') return 'ಹಂತಗಳನ್ನು ಕೇಳಿ';
    if (langKey === 'english') return 'Listen to Steps';
    return 'चरण सुनें';
  };

  if (selectedIncome) {
    const currentSteps = getSteps(selectedIncome);
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button style={styles.backBtn} onClick={handleBack}>←</button>
          <div style={styles.headerContent}>
            <div style={styles.headerIcon}>{selectedIncome.icon}</div>
            <div>
              <div style={styles.headerTitle}>{getIncomeName(selectedIncome)}</div>
              <div style={styles.headerSubtitle}>{selectedIncome.en}</div>
            </div>
          </div>
        </div>

        <div style={styles.detailContent}>
          <div style={styles.infoGrid}>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>💰</div>
              <div style={styles.infoLabel}>{langKey === 'hindi' ? 'मासिक आय' : langKey === 'marathi' ? 'मासिक उत्पन्न' : 'Monthly Income'}</div>
              <div style={styles.infoValue}>{selectedIncome.amount}</div>
            </div>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>📊</div>
              <div style={styles.infoLabel}>{langKey === 'hindi' ? 'निवेश' : langKey === 'marathi' ? 'गुंतवणूक' : 'Investment'}</div>
              <div style={styles.infoValue}>{selectedIncome.invest}</div>
            </div>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>💪</div>
              <div style={styles.infoLabel}>{langKey === 'hindi' ? 'मेहनत' : langKey === 'marathi' ? 'मेहनत' : 'Effort'}</div>
              <div style={styles.infoValue}>{selectedIncome.effort}</div>
            </div>
          </div>

          <div style={styles.sectionCard}>
            <div style={styles.sectionTitle}>
              📋 {getStepText()}
              <button style={styles.speakBtn} onClick={handleSpeakSteps}>🔊</button>
            </div>
            <div style={styles.stepsContainer}>
              {currentSteps.map((step, index) => (
                <div key={index} style={styles.stepItem}>
                  <div style={styles.stepNumber}>{index + 1}</div>
                  <div style={styles.stepIcon}>{step.icon}</div>
                  <div style={styles.stepContent}>
                    <div style={styles.stepTitle}>{step.title}</div>
                    <div style={styles.stepDesc}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button style={styles.listenStepsBtn} onClick={handleSpeakSteps}>
            🔊 {getListenStepsText()}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerIcon}>💰</div>
        <div>
          <div style={styles.headerTitle}>{lang.ui.extraIncome}</div>
          <div style={styles.headerSub}>{lang.ui.landAndWeather}</div>
        </div>
      </div>

      {farmerCrops.length > 0 && (
        <div style={styles.myCropsSection}>
          <div style={styles.myCropsHeader}>
            <span style={styles.myCropsHeaderIcon}>🌾</span>
            <span style={styles.myCropsHeaderText}>
              {langKey === 'hindi' ? 'मेरी फसलें' :
               langKey === 'kannada' ? 'ನನ್ನ ಬೆಳೆಗಳು' :
               langKey === 'marathi' ? 'माझी पिके' :
               langKey === 'telugu' ? 'నా పంటలు' : 'My Crops'}
            </span>
          </div>
          <div style={styles.cropCardsRow}>
            {farmerCrops.map((farm, index) => (
              <div key={index} style={styles.cropCard}>
                <div style={styles.cropIcon}>🌱</div>
                <div style={styles.cropName}>{farm.crop}</div>
                {farm.farmName && (
                  <div style={styles.cropFarmName}>{farm.farmName}</div>
                )}
                {farm.size && (
                  <div style={styles.cropMeta}>📐 {farm.size}</div>
                )}
                {farm.location && (
                  <div style={styles.cropMeta}>📍 {farm.location}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={styles.searchBar}>
        <input
          style={styles.searchInput}
          placeholder={langKey === 'hindi' ? 'आय अवसर खोजें...' : langKey === 'marathi' ? 'उत्पन्न संधी शोधा...' : 'Search income opportunities...'}
          value={heard}
          onChange={(e) => setHeard(e.target.value)}
        />
        <button
          style={{
            ...styles.searchBtn,
            backgroundColor: listening ? '#D32F2F' : '#E65100'
          }}
          onClick={listening ? stopListeningHandler : startListeningHandler}
        >
          {listening ? '🔴' : '🔍'}
        </button>
      </div>
      {listening && (
        <div style={styles.listeningText}>
          {langKey === 'hindi' ? 'सुन रहे हैं...' : 'Listening...'}
        </div>
      )}

      {incomes.map((item, i) => (
        <div key={i} style={styles.card} onClick={() => handleIncomeClick(item)}>
          <div style={styles.cardTop}>
            <div>
              <div style={styles.cardName}>{getIncomeName(item)}</div>
              <div style={styles.cardAmount}>{item.amount}</div>
            </div>
            <div style={styles.cardIcon}>{item.icon}</div>
          </div>
          <div style={styles.cardMeta}>
            <span>{lang.ui.invest} {item.invest}</span>
            <span style={styles.dot}>•</span>
            <span>{lang.ui.effort} {item.effort}</span>
          </div>
          <button
            style={styles.ctaBtn}
            onClick={(e) => {
              e.stopPropagation();
              smartSpeak(getIncomeName(item), langKey);
            }}
          >
            {lang.ui.listenAndLearn}
          </button>
        </div>
      ))}

      <div style={{ height: 80 }} />
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: '#f0faf0',
    minHeight: '100vh',
  },
  header: {
    background: 'linear-gradient(160deg, #E65100, #F57C00)',
    padding: '48px 20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    borderRadius: '0 0 24px 24px',
  },
  backBtn: {
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    borderRadius: '50%',
    width: 40,
    height: 40,
    fontSize: 20,
    color: 'white',
    cursor: 'pointer',
    marginRight: 8,
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  headerIcon: {
    width: 46,
    height: 46,
    background: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
  },
  headerTitle: { fontSize: 26, fontWeight: 800, color: 'white' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  headerSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  myCropsSection: {
    margin: '16px 16px 0',
    background: 'white',
    borderRadius: 16,
    padding: 16,
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  },
  myCropsHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  myCropsHeaderIcon: { fontSize: 20 },
  myCropsHeaderText: {
    fontSize: 16,
    fontWeight: 700,
    color: '#2E7D32',
  },
  cropCardsRow: {
    display: 'flex',
    gap: 10,
    overflowX: 'auto',
    paddingBottom: 4,
  },
  cropCard: {
    minWidth: 110,
    background: '#f0faf0',
    border: '1.5px solid #A5D6A7',
    borderRadius: 12,
    padding: '12px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },
  cropIcon: { fontSize: 28 },
  cropName: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1a1a1a',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  cropFarmName: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: 600,
    textAlign: 'center',
  },
  cropMeta: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },

  searchBar: {
    display: 'flex',
    padding: '12px 16px',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: 12,
    border: '2px solid #E65100',
    fontSize: 15,
    outline: 'none',
  },
  searchBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    border: 'none',
    cursor: 'pointer',
    fontSize: 20,
  },
  listeningText: {
    textAlign: 'center',
    color: '#D32F2F',
    fontSize: 14,
    fontWeight: 500,
    padding: '8px',
  },
  card: {
    margin: '12px 16px 0',
    background: 'white',
    borderRadius: 16,
    padding: 18,
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    cursor: 'pointer',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardName: { fontSize: 18, fontWeight: 700, color: '#1a1a1a' },
  cardAmount: { fontSize: 22, fontWeight: 800, color: '#2E7D32', marginTop: 4 },
  cardIcon: {
    width: 48,
    height: 48,
    background: '#FFF8E1',
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
  },
  cardMeta: {
    fontSize: 13,
    color: '#666',
    marginTop: 8,
    display: 'flex',
    gap: 6,
    alignItems: 'center',
  },
  dot: { fontSize: 16 },
  ctaBtn: {
    width: '100%',
    marginTop: 14,
    padding: 14,
    background: '#F57C00',
    color: 'white',
    border: 'none',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
  },
  detailContent: { padding: 16 },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 10,
    marginBottom: 16,
  },
  infoCard: {
    background: 'white',
    borderRadius: 12,
    padding: 14,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  infoIcon: { fontSize: 24, marginBottom: 6 },
  infoLabel: { fontSize: 11, color: '#888', fontWeight: 500, textAlign: 'center' },
  infoValue: { fontSize: 13, fontWeight: 700, color: '#E65100', marginTop: 4, textAlign: 'center' },
  sectionCard: {
    background: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: 12,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speakBtn: {
    background: '#E65100',
    border: 'none',
    borderRadius: '50%',
    width: 36,
    height: 36,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: 18,
  },
  stepsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  stepItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    background: '#FFF8E1',
    borderRadius: 12,
    border: '1px solid #FFE0B2',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    background: '#E65100',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 700,
    flexShrink: 0,
  },
  stepIcon: {
    fontSize: 24,
    flexShrink: 0,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#E65100',
    marginBottom: 4,
  },
  stepDesc: {
    fontSize: 13,
    color: '#444',
    lineHeight: 1.4,
  },
  listenStepsBtn: {
    width: '100%',
    padding: 14,
    background: '#FF9800',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
};

export default IncomeScreen;

