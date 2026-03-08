import React, { useState } from 'react';
import { getLang } from '../languages';
import { speakHindi } from '../services/pollyService';
import logo from '../image/logo1.png';

function CropScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const crops = [
    {
      id: 'wheat',
      hi: 'गेहूं',
      kn: 'ಗೋಧಿ',
      mr: 'गहू',
      te: 'ధాన्य',
      en: 'Wheat',
      icon: '🌾',
      color: '#FFB74D',
      details: {
        season: { hi: 'नवंबर - अप्रैल', en: 'November - April' },
        water: { hi: '4-5 बार', en: '4-5 times' },
        fertilizer: { hi: 'यूरिया, DAP, पोटाश', en: 'Urea, DAP, Potash' },
        harvest: { hi: '120-150 दिन', en: '120-150 days' },
        soil: { hi: 'दोमट मिट्टी', en: 'Loamy soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, हरी खाद',
            pestControl:
              'नेमैटोड्स के लिए मारिगोल्ड की खेती, पक्षियों के लिए परचूर',
            tips: 'जैविक खाद का उपयोग 3-4 टन प्रति एकड़ की दर से करें। फसल चक्र का पालन करें।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Green Manure',
            pestControl:
              'Marigold for nematodes, Bird perches for pest control',
            tips: 'Apply 3-4 tons of organic manure per acre. Follow crop rotation.',
          },
        },
        tips: {
          hi: [
            'बुवाई से पहले खेत को समतल करें',
            'बीज को 2-3 सेमी गहराई पर बोएं',
            'पहली सिंचाई 20-25 दिन पर करें',
            'फसल पकने पर कटाई करें',
          ],
          en: [
            'Level the field before sowing',
            'Sow seeds at 2-3 cm depth',
            'First irrigation at 20-25 days',
            'Harvest when crop turns golden',
          ],
        },
      },
    },
    {
      id: 'tomato',
      hi: 'टमाटर',
      kn: 'ಟೊಮೆಟೊ',
      mr: 'टोमॅटो',
      te: 'టೊಮಾಟೊ',
      en: 'Tomato',
      icon: '🍅',
      color: '#EF5350',
      details: {
        season: { hi: 'जून - सितंबर', en: 'June - September' },
        water: { hi: '2-3 दिन में', en: 'Every 2-3 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '60-90 दिन', en: '60-90 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद, बायोफर्टिलाइजर',
            pestControl:
              'ट्राइकोडर्मा, नीम की खली, लाल मकड़ी के लिए प्रेडेटर माइट',
            tips: 'जैविक खाद 10-15 टन प्रति एकड़। नीम स्प्रे 15 दिन में करें।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM, Biofertilizers',
            pestControl:
              'Trichoderma, Neem cake, Predator mites for red spider',
            tips: 'Apply 10-15 tons organic manure per acre. Spray neem solution every 15 days.',
          },
        },
        tips: {
          hi: [
            'पौधों को 60 सेमी दूरी पर लगाएं',
            'नियमित पानी दें, जलभराव न होने दें',
            'फलों को तोड़ने से पहले लाल होने दें',
            'कीटों से बचाव के लिए नेट का उपयोग करें',
          ],
          en: [
            'Plant seedlings 60 cm apart',
            'Water regularly, avoid waterlogging',
            'Let fruits turn red before harvesting',
            'Use nets to protect from pests',
          ],
        },
      },
    },
    {
      id: 'maize',
      hi: 'मक्का',
      kn: 'ಮೆಕ್ಕೆಜೋಳ',
      mr: 'मका',
      te: 'মక్క',
      en: 'Maize',
      icon: '🌽',
      color: '#FFD54F',
      details: {
        season: { hi: 'जून - अक्टूबर', en: 'June - October' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'यूरिया, DAP', en: 'Urea, DAP' },
        harvest: { hi: '90-120 दिन', en: '90-120 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, हरी खाद',
            pestControl: 'बायोकंट्रोल एजेंट, फेरोमोन ट्रैप',
            tips: 'सेंडी लोम में जैविक खाद अच्छी तरह मिलाएं। स्टॉक बोरर से बचाव जरूरी।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Green Manure',
            pestControl: 'Biocontrol agents, Pheromone traps',
            tips: 'Mix organic manure well in sandy loam. Protect from stem borer.',
          },
        },
        tips: {
          hi: [
            'बीज को 5 सेमी गहराई पर बोएं',
            'पौधों के बीच 75 सेमी दूरी रखें',
            'बाले निकलते समय पानी जरूरी है',
            'चेटा से बचाव करें',
          ],
          en: [
            'Sow seeds at 5 cm depth',
            'Maintain 75 cm spacing between plants',
            'Water is crucial at tasseling stage',
            'Protect from stem borer',
          ],
        },
      },
    },
    {
      id: 'onion',
      hi: 'प्याज',
      kn: 'ಈರುಳ್ಳಿ',
      mr: 'कांदा',
      te: 'ఉల్లిపాయ',
      en: 'Onion',
      icon: '🧅',
      color: '#BA68C8',
      details: {
        season: { hi: 'अक्टूबर - मार्च', en: 'October - March' },
        water: { hi: '3-4 दिन में', en: 'Every 3-4 days' },
        fertilizer: { hi: 'नाइट्रोजन, फास्फोरस', en: 'Nitrogen, Phosphorus' },
        harvest: { hi: '90-120 दिन', en: '90-120 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद, बोनमील',
            pestControl: 'नीम की खली, सब्जी बासिलियस',
            tips: 'जैविक नाइट्रोजन के लिए डालिया की खेती करें।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM, Bone meal',
            pestControl: 'Neem cake, Bacillus subtilis',
            tips: 'Grow dhaincha for organic nitrogen supplementation.',
          },
        },
        tips: {
          hi: [
            'प्याज की बुवाई सितंबर-अक्टूबर में करें',
            'सिंचाई बंद करें जब पत्ते गिरने लगें',
            'धूप में सुखाएं फिर स्टोर करें',
            'कीटों से सुरक्षा रखें',
          ],
          en: [
            'Sow onion seeds in September-October',
            'Stop irrigation when leaves fall',
            'Dry in sun before storing',
            'Protect from pests and diseases',
          ],
        },
      },
    },
    {
      id: 'soybean',
      hi: 'सोयाबीन',
      kn: 'ಸೋಯಾಬೀನ್',
      mr: 'सोयाबीन',
      te: 'सोयाबीन',
      en: 'Soybean',
      icon: '🫘',
      color: '#81C784',
      details: {
        season: { hi: 'जून - अक्टूबर', en: 'June - October' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: {
          hi: 'Rhizobium बीज उपचार',
          en: 'Rhizobium seed treatment',
        },
        harvest: { hi: '90-120 दिन', en: '90-120 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'Rhizobium, PSB, वर्मीकम्पोस्ट',
            pestControl: 'ट्राइकोडर्मा, बायोकंट्रोल',
            tips: 'Rhizobium से बीज उपचार जरूरी। फसल चक्र का पालन करें।',
          },
          en: {
            fertilizers: 'Rhizobium, PSB, Vermicompost',
            pestControl: 'Trichoderma, Biocontrol agents',
            tips: 'Seed treatment with Rhizobium is essential. Follow crop rotation.',
          },
        },
        tips: {
          hi: [
            'बीज को Rhizobium से उपचारित करें',
            'फूल आने पर नमी बनाए रखें',
            'फली पटाई करें',
            'कने पर कफसल चक्र का पालन करें',
          ],
          en: [
            'Treat seeds with Rhizobium culture',
            'Maintain moisture at flowering',
            'Harvest when pods mature',
            'Follow crop rotation',
          ],
        },
      },
    },
    {
      id: 'cotton',
      hi: 'कपास',
      kn: 'ಹತ್ತಿ',
      mr: 'कापूस',
      te: 'পত্ত',
      en: 'Cotton',
      icon: '🌿',
      color: '#90A4AE',
      details: {
        season: { hi: 'अप्रैल - नवंबर', en: 'April - November' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'NPK, जिंक', en: 'NPK, Zinc' },
        harvest: { hi: '150-180 दिन', en: '150-180 days' },
        soil: { hi: 'काली मिट्टी', en: 'Black cotton soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, हरी खाद',
            pestControl: 'बायोफर्टिलाइजर, ट्राइकोडर्मा, पक्षी परच',
            tips: 'जैविक खाद 8-10 टन प्रति एकड़। pink bollworm से बचाव जरूरी।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Green Manure',
            pestControl: 'Biofertilizers, Trichoderma, Bird perches',
            tips: 'Apply 8-10 tons organic manure per acre. Protect from pink bollworm.',
          },
        },
        tips: {
          hi: [
            'कपास के लिए गहरी जुताई करें',
            'पौधों को 90 सेमी दूरी पर लगाएं',
            'कीटों से नियंत्रण जरूरी है',
            'फूलों को गिरने से बचाएं',
          ],
          en: [
            'Deep ploughing for cotton',
            'Plant seedlings 90 cm apart',
            'Pest control is essential',
            'Prevent flower drop',
          ],
        },
      },
    },
    // New Crop 7: Rice
    {
      id: 'rice',
      hi: 'धान',
      kn: 'ಅಕ್ಕಿ',
      mr: 'भात',
      te: 'ధాన्य',
      en: 'Rice',
      icon: '🍚',
      color: '#F5F5F5',
      details: {
        season: { hi: 'जून - नवंबर', en: 'June - November' },
        water: { hi: 'निरंतर', en: 'Continuous' },
        fertilizer: { hi: 'यूरिया, DAP', en: 'Urea, DAP' },
        harvest: { hi: '120-150 दिन', en: '120-150 days' },
        soil: { hi: 'चिकनी मिट्टी', en: 'Clayey soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, हरी खाद, वर्मीकम्पोस्ट',
            pestControl: 'डुंगे की खेती, मछली पालन, बत्तख पालन',
            tips: 'SRI विधि से जैविक धान की खेती करें। खेत में बत्तखें छोड़ें।',
          },
          en: {
            fertilizers: 'FYM, Green Manure, Vermicompost',
            pestControl: 'Duck farming, Fish cultivation, Azolla',
            tips: 'Practice SRI method for organic rice. Release ducks in field.',
          },
        },
        tips: {
          hi: [
            'बुवाई से पहले बीज को अंकुरित करें',
            'पौधों को 20-25 सेमी दूरी पर लगाएं',
            'निरंतर पानी रखें लेकिन जलभराव न हो',
            'जब दाने सुनहरे हों तब कटाई करें',
          ],
          en: [
            'Soak seeds before sowing for germination',
            'Plant seedlings at 20-25 cm spacing',
            'Maintain continuous water but avoid flooding',
            'Harvest when grains turn golden',
          ],
        },
      },
    },
    // New Crop 8: Potato
    {
      id: 'potato',
      hi: 'आलू',
      kn: 'ಬಟಾಟೆ',
      mr: 'बटाटा',
      te: 'బంగాళాదుంప',
      en: 'Potato',
      icon: '🥔',
      color: '#D7CCC8',
      details: {
        season: { hi: 'अक्टूबर - मार्च', en: 'October - March' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'यूरिया, DAP, पोटाश', en: 'Urea, DAP, Potash' },
        harvest: { hi: '90-120 दिन', en: '90-120 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, छांई',
            pestControl: 'Bacillus thuringiensis, नीम की खली',
            tips: 'जैविक आलू के लिए सिंथेटिक कीटनाशकों से बचें।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Farmyard manure',
            pestControl: 'Bacillus thuringiensis, Neem cake',
            tips: 'Avoid synthetic pesticides for organic potatoes.',
          },
        },
        tips: {
          hi: [
            'आलू को 10-15 सेमी गहराई पर लगाएं',
            'कंदों के बीच 60 सेमी दूरी रखें',
            'उगने के बाद मिट्टी चढ़ाएं',
            'पत्तों के सूखने पर कटाई करें',
          ],
          en: [
            'Plant potatoes at 10-15 cm depth',
            'Maintain 60 cm spacing between tubers',
            'Earth up soil after sprouting',
            'Harvest when leaves dry up',
          ],
        },
      },
    },
    // New Crop 9: Brinjal
    {
      id: 'brinjal',
      hi: 'बैंगन',
      kn: 'ಬದನೆಕಾಯಿ',
      mr: 'वांगी',
      te: 'కోబే',
      en: 'Brinjal',
      icon: '🍆',
      color: '#7E57C2',
      details: {
        season: { hi: 'जून - अक्टूबर', en: 'June - October' },
        water: { hi: '5-7 दिन में', en: 'Every 5-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '60-80 दिन', en: '60-80 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद, बायोफर्टिलाइजर',
            pestControl: 'नीम का तेल, ट्राइकोडर्मा, कीटभक्षी',
            tips: 'फल बेधक के लिए जैविक नियंत्रण उपाय करें।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM, Biofertilizers',
            pestControl: 'Neem oil, Trichoderma, Predatory insects',
            tips: 'Use biological control for fruit borer.',
          },
        },
        tips: {
          hi: [
            'पौधों को 60-75 सेमी दूरी पर लगाएं',
            'नियमित सिंचाई करें',
            'पकी हुई फलों को तोड़ें',
            'कीटों से बचाव के लिए नेट का उपयोग करें',
          ],
          en: [
            'Plant seedlings 60-75 cm apart',
            'Water regularly',
            'Harvest mature fruits',
            'Use nets to protect from pests',
          ],
        },
      },
    },
    // New Crop 10: Green Gram
    {
      id: 'greengram',
      hi: 'मूंग',
      kn: 'ಹಸಿ ಅವರೆ',
      mr: 'मूग',
      te: 'పెసలు',
      en: 'Green Gram',
      icon: '🟢',
      color: '#66BB6A',
      details: {
        season: { hi: 'मार्च - जून', en: 'March - June' },
        water: { hi: '10-15 दिन में', en: 'Every 10-15 days' },
        fertilizer: { hi: 'Rhizobium', en: 'Rhizobium' },
        harvest: { hi: '60-70 दिन', en: '60-70 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'Rhizobium, PSB, वर्मीकम्पोस्ट',
            pestControl: 'बायोकंट्रोल एजेंट, फेरोमोन ट्रैप',
            tips: 'मूंग दाल के लिए जैविक खेती आसान और फायदेमंद है।',
          },
          en: {
            fertilizers: 'Rhizobium, PSB, Vermicompost',
            pestControl: 'Biocontrol agents, Pheromone traps',
            tips: 'Organic green gram farming is easy and profitable.',
          },
        },
        tips: {
          hi: [
            'बीज को 4-5 सेमी गहराई पर बोएं',
            'पौधों के बीच 30-45 सेमी दूरी रखें',
            'फली पकने पर कटाई करें',
            'फसल चक्र में मूंग उगाएं',
          ],
          en: [
            'Sow seeds at 4-5 cm depth',
            'Maintain 30-45 cm spacing between plants',
            'Harvest when pods mature',
            'Grow green gram in crop rotation',
          ],
        },
      },
    },
    // New Crop 11: Black Gram
    {
      id: 'blackgram',
      hi: 'उड़द',
      kn: 'ಉದ್ದು',
      mr: 'उडद',
      te: 'মినুগulu',
      en: 'Black Gram',
      icon: '⚫',
      color: '#424242',
      details: {
        season: { hi: 'जून - सितंबर', en: 'June - September' },
        water: { hi: '10-15 दिन में', en: 'Every 10-15 days' },
        fertilizer: { hi: 'Rhizobium', en: 'Rhizobium' },
        harvest: { hi: '70-90 दिन', en: '70-90 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'Rhizobium, गोबर की खाद, वर्मीकम्पोस्ट',
            pestControl: 'नेमैटोड कंट्रोल, जैविक कीटनाशक',
            tips: 'नाइट्रोजन स्थिरीकरण के लिए Rhizobium जरूरी।',
          },
          en: {
            fertilizers: 'Rhizobium, FYM, Vermicompost',
            pestControl: 'Nematode control, Biopesticides',
            tips: 'Rhizobium is essential for nitrogen fixation.',
          },
        },
        tips: {
          hi: [
            'बीज को 3-4 सेमी गहराई पर बोएं',
            'पौधों के बीच 30 सेमी दूरी रखें',
            'फली पकने पर तुरंत कटाई करें',
            'धूप में सुखाएं फिर दाल निकालें',
          ],
          en: [
            'Sow seeds at 3-4 cm depth',
            'Maintain 30 cm spacing between plants',
            'Harvest immediately when pods mature',
            'Dry in sun then extract dal',
          ],
        },
      },
    },
    // New Crop 12: Groundnut
    {
      id: 'groundnut',
      hi: 'मूंगफली',
      kn: 'ಶೇಂಗಾ',
      mr: 'शेंग',
      te: 'پALLY',
      en: 'Groundnut',
      icon: '🥜',
      color: '#FF8A65',
      details: {
        season: { hi: 'जून - अक्टूबर', en: 'June - October' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'Gypsum, DAP', en: 'Gypsum, DAP' },
        harvest: { hi: '120-150 दिन', en: '120-150 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, बोनमील',
            pestControl: 'ट्राइकोडर्मा, नीम की खली',
            tips: 'जिप्सम 500 किग्रा प्रति एकड़ डालें।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Bone meal',
            pestControl: 'Trichoderma, Neem cake',
            tips: 'Apply gypsum 500 kg per acre.',
          },
        },
        tips: {
          hi: [
            'बीज को 5-6 सेमी गहराई पर बोएं',
            'पौधों के बीच 22-30 सेमी दूरी रखें',
            'पत्ते पीले होने पर कटाई करें',
            'फलियों को धूप में अच्छी तरह सुखाएं',
          ],
          en: [
            'Sow seeds at 5-6 cm depth',
            'Maintain 22-30 cm spacing between plants',
            'Harvest when leaves turn yellow',
            'Dry pods thoroughly in sun',
          ],
        },
      },
    },
    // New Crop 13: Mustard
    {
      id: 'mustard',
      hi: 'सरसों',
      kn: 'ಸಾಸಿವೆ',
      mr: 'मोहरी',
      te: 'ఆవు',
      en: 'Mustard',
      icon: '🌻',
      color: '#FFB300',
      details: {
        season: { hi: 'अक्टूबर - मार्च', en: 'October - March' },
        water: { hi: '15-20 दिन में', en: 'Every 15-20 days' },
        fertilizer: { hi: 'यूरिया, DAP', en: 'Urea, DAP' },
        harvest: { hi: '120-150 दिन', en: '120-150 days' },
        soil: { hi: 'दोमट मिट्टी', en: 'Loamy soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, हरी खाद',
            pestControl: 'नीम का तेल, जैविक कीटनाशक',
            tips: 'सरसों की खेती में जैविक विधि से अच्छी पैदावार मिलती है।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Green Manure',
            pestControl: 'Neem oil, Biopesticides',
            tips: 'Organic mustard gives good yield with proper methods.',
          },
        },
        tips: {
          hi: [
            'बीज को 2-3 सेमी गहराई पर बोएं',
            'पौधों के बीच 30-45 सेमी दूरी रखें',
            'फलियां पीली होने पर कटाई करें',
            'बीज निकालने से पहले अच्छी तरह सुखाएं',
          ],
          en: [
            'Sow seeds at 2-3 cm depth',
            'Maintain 30-45 cm spacing between plants',
            'Harvest when pods turn yellow',
            'Dry thoroughly before extracting seeds',
          ],
        },
      },
    },
    // New Crop 14: Sugarcane
    {
      id: 'sugarcane',
      hi: 'गन्ना',
      kn: 'ಕಬ್ಬು',
      mr: 'ऊस',
      te: 'చెరుకు',
      en: 'Sugarcane',
      icon: '🎋',
      color: '#8D6E63',
      details: {
        season: { hi: 'जनवरी - मई', en: 'January - May' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '12-18 महीने', en: '12-18 months' },
        soil: { hi: 'गहरी दोमट', en: 'Deep loamy soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद 20-25 टन, वर्मीकम्पोस्ट, हरी खाद',
            pestControl: 'ट्राइकोडर्मा, बायोकंट्रोल, बत्तख पालन',
            tips: 'जैविक गन्ने के लिए 20-25 टन गोबर की खाद प्रति एकड़ उपयोग करें।',
          },
          en: {
            fertilizers: 'FYM 20-25 tons, Vermicompost, Green Manure',
            pestControl: 'Trichoderma, Biocontrol, Duck farming',
            tips: 'Use 20-25 tons FYM per acre for organic sugarcane.',
          },
        },
        tips: {
          hi: [
            'खेत की अच्छी तैयारी करें',
            'दोड़ को 120 सेमी दूरी पर लगाएं',
            'नियमित सिंचाई और निराई करें',
            'जब गन्ना पीला हो तब कटाई करें',
          ],
          en: [
            'Prepare field thoroughly',
            'Plant setts at 120 cm spacing',
            'Regular irrigation and weeding',
            'Harvest when cane turns golden',
          ],
        },
      },
    },
    // New Crop 15: Ginger
    {
      id: 'ginger',
      hi: 'अदरक',
      kn: 'ಶಿಂಗ್ಡಾ',
      mr: 'आलें',
      te: 'అలువు',
      en: 'Ginger',
      icon: '🫚',
      color: '#D4A574',
      details: {
        season: { hi: 'अप्रैल - मई', en: 'April - May' },
        water: { hi: '5-7 दिन में', en: 'Every 5-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '8-10 महीने', en: '8-10 months' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद, बायोफर्टिलाइजर',
            pestControl: 'ट्राइकोडर्मा, नीम की खली',
            tips: 'छायादार स्थान में उगाएं। जैविक अदरक की बहुत मांग है।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM, Biofertilizers',
            pestControl: 'Trichoderma, Neem cake',
            tips: 'Grow in partial shade. Organic ginger has high demand.',
          },
        },
        tips: {
          hi: [
            'जड़ों को 5-7 सेमी गहराई पर लगाएं',
            'पौधों के बीच 30-45 सेमी दूरी रखें',
            'छायादार स्थान पसंद करता है',
            'पत्तों के सूखने पर कंद निकालें',
          ],
          en: [
            'Plant rhizomes at 5-7 cm depth',
            'Maintain 30-45 cm spacing between plants',
            'Prefers partial shade',
            'Harvest when leaves dry up',
          ],
        },
      },
    },
    // New Crop 16: Turmeric
    {
      id: 'turmeric',
      hi: 'हल्दी',
      kn: 'ಅರಿಶಿನಾ',
      mr: 'हळद',
      te: 'पస्प/',
      en: 'Turmeric',
      icon: '🟡',
      color: '#FFCA28',
      details: {
        season: { hi: 'मई - जून', en: 'May - June' },
        water: { hi: '7-10 दिन में', en: 'Every 7-10 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '8-9 महीने', en: '8-9 months' },
        soil: { hi: 'दोमट मिट्टी', en: 'Loamy soil' },
        organic: {
          hi: {
            fertilizers: 'गोबर की खाद, वर्मीकम्पोस्ट, हरी खाद',
            pestControl: 'नीम की खली, ट्राइकोडर्मा',
            tips: 'जैविक हल्दी की खेती से अच्छी आय होती है।',
          },
          en: {
            fertilizers: 'FYM, Vermicompost, Green Manure',
            pestControl: 'Neem cake, Trichoderma',
            tips: 'Organic turmeric farming gives good income.',
          },
        },
        tips: {
          hi: [
            'कंदों को 10 सेमी गहराई पर लगाएं',
            'पौधों के बीच 45-60 सेमी दूरी रखें',
            'छायादार स्थान उपयुक्त',
            'पत्तों के पीले होने पर कटाई करें',
          ],
          en: [
            'Plant rhizomes at 10 cm depth',
            'Maintain 45-60 cm spacing between plants',
            ' suitable',
            'HarvestPartial shade is when leaves turn yellow',
          ],
        },
      },
    },
    // New Crop 17: Chilies
    {
      id: 'chilies',
      hi: 'मिर्च',
      kn: 'ಮೆಣಸು',
      mr: 'मिरची',
      te: 'மிளகாய்',
      en: 'Chilies',
      icon: '🌶️',
      color: '#C62828',
      details: {
        season: { hi: 'जून - सितंबर', en: 'June - September' },
        water: { hi: '4-7 दिन में', en: 'Every 4-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '60-90 दिन', en: '60-90 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद, बायोफर्टिलाइजर',
            pestControl: 'नीम का तेल, स्पोडोप्टेरा के लिए बायोकंट्रोल',
            tips: 'मिर्च में जैविक नियंत्रण बहुत प्रभावी है।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM, Biofertilizers',
            pestControl: 'Neem oil, Biocontrol for spodoptera',
            tips: 'Biological control is very effective in chilies.',
          },
        },
        tips: {
          hi: [
            'पौधों को 60 सेमी दूरी पर लगाएं',
            'लाल होने पर मिर्च तोड़ें',
            'नियमित सिंचाई करें',
            'कीटों से बचाव के लिए नेट का उपयोग करें',
          ],
          en: [
            'Plant seedlings 60 cm apart',
            'Harvest when chilies turn red',
            'Water regularly',
            'Use nets to protect from pests',
          ],
        },
      },
    },
    // New Crop 18: Cabbage
    {
      id: 'cabbage',
      hi: 'पत्ता गोभी',
      kn: 'ಎಲೆ ಕೋಸು',
      mr: 'पत्ता गोभी',
      te: 'ఆకు',
      en: 'Cabbage',
      icon: '🥬',
      color: '#4CAF50',
      details: {
        season: { hi: 'सितंबर - फरवरी', en: 'September - February' },
        water: { hi: '5-7 दिन में', en: 'Every 5-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '70-90 दिन', en: '70-90 days' },
        soil: { hi: 'दोमट मिट्टी', en: 'Loamy soil' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद',
            pestControl: 'बायोकंट्रोल, नीम का तेल, कीटभक्षी',
            tips: 'श Category के लिए जैविक कीटनाशकों का उपयोग करें।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM',
            pestControl: 'Biocontrol, Neem oil, Predatory insects',
            tips: 'Use biopesticides for caterpillar control.',
          },
        },
        tips: {
          hi: [
            'पौधों को 45-60 सेमी दूरी पर लगाएं',
            'सिरा बनने पर कटाई करें',
            'नियमित सिंचाई करें',
            'कीटों से सुरक्षा रखें',
          ],
          en: [
            'Plant seedlings 45-60 cm apart',
            'Harvest when head is firm',
            'Water regularly',
            'Protect from pests',
          ],
        },
      },
    },
    // New Crop 19: Cauliflower
    {
      id: 'cauliflower',
      hi: 'फूल गोभी',
      kn: 'ಹೂಕೋಸು',
      mr: 'फूल गोभी',
      te: 'pomfret',
      en: 'Cauliflower',
      icon: '🥰',
      color: '#FFF9C4',
      details: {
        season: { hi: 'सितंबर - मार्च', en: 'September - March' },
        water: { hi: '5-7 दिन में', en: 'Every 5-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '65-80 दिन', en: '65-80 days' },
        soil: { hi: 'दोमट मिट्टी', en: 'Loamy soil' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद',
            pestControl: 'नेमैटोड कंट्रोल, जैविक कीटनाशक',
            tips: 'सफेद गोभी की जैविक खेती से अच्छा मूल्य मिलता है।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM',
            pestControl: 'Nematode control, Biopesticides',
            tips: 'Organic cauliflower fetches good price in market.',
          },
        },
        tips: {
          hi: [
            'पौधों को 45 सेमी दूरी पर लगाएं',
            'फूल सफेद होने पर कटाई करें',
            'नियमित सिंचाई करें',
            'धूप से बचाएं',
          ],
          en: [
            'Plant seedlings 45 cm apart',
            'Harvest when curds are white',
            'Water regularly',
            'Protect from direct sunlight',
          ],
        },
      },
    },
    // New Crop 20: Ladyfinger/Okra
    {
      id: 'ladyfinger',
      hi: 'भिंडी',
      kn: 'ಬೆಂಡೆಕಾಯಿ',
      mr: 'भेंडी',
      te: 'బెండకాయ',
      en: 'Ladyfinger',
      icon: '🥒',
      color: '#8BC34A',
      details: {
        season: { hi: 'जून - सितंबर', en: 'June - September' },
        water: { hi: '5-7 दिन में', en: 'Every 5-7 days' },
        fertilizer: { hi: 'NPK, गोबर की खाद', en: 'NPK, FYM' },
        harvest: { hi: '45-60 दिन', en: '45-60 days' },
        soil: { hi: 'बलुई दोमट', en: 'Sandy loam' },
        organic: {
          hi: {
            fertilizers: 'वर्मीकम्पोस्ट, गोबर की खाद',
            pestControl: 'नीम का तेल, फल मक्खी के लिए जैविक जाल',
            tips: 'फल मक्खी से बचाव के लिए फलों को जाल से ढकें।',
          },
          en: {
            fertilizers: 'Vermicompost, FYM',
            pestControl: 'Neem oil, Fruit fly traps',
            tips: 'Cover fruits with nets to protect from fruit fly.',
          },
        },
        tips: {
          hi: [
            'बीज को 2-3 सेमी गहराई पर बोएं',
            'पौधों के बीच 45-60 सेमी दूरी रखें',
            'फलों को 5-7 सेमी लंबाई पर तोड़ें',
            'नियमित तोड़ाई करें',
          ],
          en: [
            'Sow seeds at 2-3 cm depth',
            'Maintain 45-60 cm spacing between plants',
            'Harvest when fruits are 5-7 cm long',
            'Harvest regularly for more production',
          ],
        },
      },
    },
  ];

  // Get registered crops from farmer data - filter based on what was saved during onboarding
  const getRegisteredCrops = () => {
    // First check old format (single field)
    let farmCrops = farmerData?.farmCrops || farmerData?.crops || '';

    // If no crops in old format, check farms array
    if (!farmCrops && farmerData?.farms && farmerData.farms.length > 0) {
      // Collect crops from all farms
      const allCrops = [];
      farmerData.farms.forEach((farm) => {
        if (farm.farmCrops) {
          allCrops.push(farm.farmCrops);
        }
      });
      farmCrops = allCrops.join(', ');
    }

    if (!farmCrops) return crops.slice(0, 2); // Default to first 2 if no crops registered

    // Check which crops from our list match the registered crops
    const registered = [];
    const farmCropsLower = farmCrops.toLowerCase();

    crops.forEach((crop) => {
      if (
        farmCropsLower.includes(crop.id) ||
        farmCropsLower.includes(crop.en.toLowerCase()) ||
        farmCropsLower.includes(crop.hi)
      ) {
        registered.push(crop);
      }
    });

    // If no matches, show default crops
    return registered.length > 0 ? registered : crops.slice(0, 2);
  };

  const registeredCrops = getRegisteredCrops();

  // Filter explore crops based on search query
  const filterCropsBySearch = (cropList) => {
    if (!searchQuery.trim()) return cropList;

    const query = searchQuery.toLowerCase();
    return cropList.filter(
      (crop) =>
        crop.en.toLowerCase().includes(query) ||
        crop.hi.includes(query) ||
        crop.kn.includes(query) ||
        crop.mr.includes(query) ||
        crop.te.includes(query) ||
        crop.id.toLowerCase().includes(query),
    );
  };

  const exploreCrops = filterCropsBySearch(
    crops.filter((c) => !registeredCrops.includes(c)),
  );

  const getCropName = (crop) => {
    if (langKey === 'english') return crop.en;
    if (langKey === 'kannada') return crop.kn;
    if (langKey === 'marathi') return crop.mr;
    if (langKey === 'telugu') return crop.te;
    return crop.hi;
  };

  const handleCropClick = (crop) => {
    setSelectedCrop(crop);
    // Speak crop details
    const text =
      langKey === 'hindi' || langKey === 'marathi'
        ? `${crop.hi} की खेती। मौसम: ${crop.details.season.hi}। सिंचाई: ${crop.details.water.hi}। मिट्टी: ${crop.details.soil.hi}।`
        : `Cultivation of ${crop.en}. Season: ${crop.details.season.en}. Irrigation: ${crop.details.water.en}. Soil: ${crop.details.soil.en}.`;
    speakHindi(text, { wait: true });
  };

  const handleBack = () => {
    setSelectedCrop(null);
  };

  const tips =
    langKey === 'hindi' || langKey === 'marathi'
      ? selectedCrop?.details.tips.hi
      : selectedCrop?.details.tips.en;

  const organicInfo =
    langKey === 'hindi' || langKey === 'marathi'
      ? selectedCrop?.details.organic?.hi
      : selectedCrop?.details.organic?.en;

  // Show crop detail screen
  if (selectedCrop) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button style={styles.backBtn} onClick={handleBack}>
            ←
          </button>
          <div style={styles.headerContent}>
            <div
              style={{ ...styles.headerIcon, background: selectedCrop.color }}
            >
              {selectedCrop.icon}
            </div>
            <div>
              <div style={styles.headerTitle}>{getCropName(selectedCrop)}</div>
              <div style={styles.headerSubtitle}>{selectedCrop.en}</div>
            </div>
          </div>
        </div>

        <div style={styles.detailContent}>
          {/* Quick Info Cards */}
          <div style={styles.infoGrid}>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>🗓️</div>
              <div style={styles.infoLabel}>
                {langKey === 'marathi' ? 'हंगाम' : 'Season'}
              </div>
              <div style={styles.infoValue}>
                {langKey === 'marathi' || langKey === 'hindi'
                  ? selectedCrop.details.season.hi
                  : selectedCrop.details.season.en}
              </div>
            </div>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>💧</div>
              <div style={styles.infoLabel}>
                {langKey === 'marathi' ? 'पाणी' : 'Water'}
              </div>
              <div style={styles.infoValue}>
                {langKey === 'marathi' || langKey === 'hindi'
                  ? selectedCrop.details.water.hi
                  : selectedCrop.details.water.en}
              </div>
            </div>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>🌱</div>
              <div style={styles.infoLabel}>
                {langKey === 'marathi' ? 'खत' : 'Fertilizer'}
              </div>
              <div style={styles.infoValue}>
                {langKey === 'marathi' || langKey === 'hindi'
                  ? selectedCrop.details.fertilizer.hi
                  : selectedCrop.details.fertilizer.en}
              </div>
            </div>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>📅</div>
              <div style={styles.infoLabel}>
                {langKey === 'marathi' ? 'कापणी' : 'Harvest'}
              </div>
              <div style={styles.infoValue}>
                {langKey === 'marathi' || langKey === 'hindi'
                  ? selectedCrop.details.harvest.hi
                  : selectedCrop.details.harvest.en}
              </div>
            </div>
          </div>

          {/* Soil Type */}
          <div style={styles.sectionCard}>
            <div style={styles.sectionTitle}>
              🏝️ {langKey === 'marathi' ? 'मातीचा प्रकार' : 'Soil Type'}
            </div>
            <div style={styles.soilType}>
              {langKey === 'marathi' || langKey === 'hindi'
                ? selectedCrop.details.soil.hi
                : selectedCrop.details.soil.en}
            </div>
          </div>

          {/* Organic Farming Section */}
          <div style={styles.organicSection}>
            <div style={styles.organicTitleRow}>
              <div style={styles.organicTitle}>
                🌿{' '}
                {langKey === 'marathi'
                  ? 'जैविक शेती'
                  : langKey === 'hindi'
                    ? 'जैविक खेती'
                    : 'Organic Farming'}
              </div>
              <button
                style={styles.organicSpeakBtn}
                onClick={() => {
                  if (organicInfo) {
                    const organicText = `${langKey === 'hindi' || langKey === 'marathi' ? 'जैविक खेती के लिए' : 'For organic farming'}. ${langKey === 'hindi' || langKey === 'marathi' ? 'खाद:' : 'Fertilizers:'} ${organicInfo.fertilizers}. ${langKey === 'hindi' || langKey === 'marathi' ? 'कीट नियंत्रण:' : 'Pest Control:'} ${organicInfo.pestControl}. ${langKey === 'hindi' || langKey === 'marathi' ? 'सुझाव:' : 'Tips:'} ${organicInfo.tips}`;
                    speakHindi(organicText, { wait: true });
                  }
                }}
              >
                🔊
              </button>
            </div>

            {/* Organic Fertilizers */}
            <div style={styles.organicItem}>
              <div style={styles.organicLabel}>
                🌱{' '}
                {langKey === 'marathi'
                  ? 'जैविक खते'
                  : langKey === 'hindi'
                    ? 'जैविक खाद'
                    : 'Organic Fertilizers'}
              </div>
              <div style={styles.organicValue}>
                {organicInfo?.fertilizers || 'N/A'}
              </div>
            </div>

            {/* Natural Pest Control */}
            <div style={styles.organicItem}>
              🐛{' '}
              <div style={styles.organicLabel}>
                {langKey === 'marathi'
                  ? 'नैसर्गिक कीट नियंत्रण'
                  : langKey === 'hindi'
                    ? 'प्राकृतिक कीट नियंत्रण'
                    : 'Natural Pest Control'}
              </div>
              <div style={styles.organicValue}>
                {organicInfo?.pestControl || 'N/A'}
              </div>
            </div>

            {/* Organic Tips */}
            <div style={styles.organicTipBox}>
              <div style={styles.organicTipLabel}>
                💡{' '}
                {langKey === 'marathi'
                  ? 'जैविक सूचना'
                  : langKey === 'hindi'
                    ? 'जैविक जानकारी'
                    : 'Organic Information'}
              </div>
              <div style={styles.organicTipText}>
                {organicInfo?.tips || 'N/A'}
              </div>
            </div>
          </div>

          {/* Cultivation Tips */}
          <div style={styles.tipsSection}>
            <div style={styles.tipsTitleRow}>
              <div style={styles.tipsTitle}>
                📋{' '}
                {langKey === 'marathi'
                  ? 'लागवार तंत्र'
                  : langKey === 'hindi'
                    ? 'खेती के टिप्स'
                    : 'Cultivation Tips'}
              </div>
              <button
                style={styles.tipsSpeakBtn}
                onClick={() => {
                  const tipsText = tips?.join('. ');
                  if (tipsText) {
                    speakHindi(tipsText, { wait: true });
                  }
                }}
              >
                🔊
              </button>
            </div>
            {tips?.map((tip, index) => (
              <div key={index} style={styles.tipItem}>
                <div style={styles.tipNumber}>{index + 1}</div>
                <div style={styles.tipText}>{tip}</div>
              </div>
            ))}
          </div>

          {/* Visual Guide */}
          <div style={styles.visualSection}>
            <div style={styles.visualTitle}>
              📷 {langKey === 'marathi' ? 'दृश्य मार्गदर्शन' : 'Visual Guide'}
            </div>
            <div style={styles.visualGrid}>
              <div style={styles.visualCard}>
                <div style={styles.visualEmoji}>🌱</div>
                <div style={styles.visualLabel}>
                  {langKey === 'marathi' ? 'पेरणी' : 'Sowing'}
                </div>
              </div>
              <div style={styles.visualCard}>
                <div style={styles.visualEmoji}>💧</div>
                <div style={styles.visualLabel}>
                  {langKey === 'marathi' ? 'सिंचन' : 'Irrigation'}
                </div>
              </div>
              <div style={styles.visualCard}>
                <div style={styles.visualEmoji}>🧪</div>
                <div style={styles.visualLabel}>
                  {langKey === 'marathi' ? 'खत' : 'Fertilizer'}
                </div>
              </div>
              <div style={styles.visualCard}>
                <div style={styles.visualEmoji}>🌾</div>
                <div style={styles.visualLabel}>
                  {langKey === 'marathi' ? 'कापणी' : 'Harvest'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show crop list
  return (
    <div style={styles.container}>
      {/* Professional Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.headerIcon}>🌾</div>
          <div>
            <div style={styles.headerTitle}>{lang.ui.myCrops}</div>
            <div style={styles.headerSubtitle}>
              {registeredCrops.length} {lang.ui.registeredCrops}
            </div>
          </div>
        </div>
        <div style={styles.headerRight}>
          <img src={logo} alt="KALPA" style={styles.headerLogo} />
        </div>
      </div>

      {/* KALPA AI Assistant Card */}
      <div style={styles.kalpaCard}>
        <div style={styles.kalpaCardLeft}>
          <img src={logo} alt="KALPA" style={styles.kalpaCardLogo} />
          <div style={styles.kalpaCardContent}>
            <div style={styles.kalpaCardTitle}>{lang.ui.askKALPA}</div>
            <div style={styles.kalpaCardSubtitle}>
              {lang.ui.kalpaTagline || 'Your Farming Partner'}
            </div>
          </div>
        </div>
        <button style={styles.kalpaCardBtn} onClick={() => navigate('kalpa')}>
          <span style={styles.kalpaCardBtnIcon}>💬</span>
        </button>
      </div>

      {/* Explore More Crops - With Search Bar */}
      <div style={styles.sectionHeader}>
        <div style={styles.sectionTitleExplore}>
          <span style={styles.sectionIcon}>🌿</span>
          {lang.ui.exploreCrops}
          <span style={styles.cropCount}>({exploreCrops.length})</span>
        </div>
      </div>

      {/* Search Bar */}
      <div style={styles.searchContainer}>
        <div style={styles.searchIcon}>🔍</div>
        <input
          type="text"
          style={styles.searchInput}
          placeholder={
            langKey === 'hindi' || langKey === 'marathi'
              ? 'फसल खोजें...'
              : langKey === 'kannada'
                ? 'ಬೆಳೆ ಹುಡುಕಿ'
                : langKey === 'telugu'
                  ? 'Crop tesuko'
                  : 'Search crops...'
          }
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery ? (
          <button style={styles.clearBtn} onClick={() => setSearchQuery('')}>
            ✕
          </button>
        ) : null}
      </div>

      {/* Explore Crops Grid */}
      {exploreCrops.length > 0 ? (
        <div style={styles.grid}>
          {exploreCrops.map((crop, i) => (
            <div
              key={i}
              style={styles.cropCard}
              onClick={() => handleCropClick(crop)}
            >
              <div style={{ ...styles.cropIconBg, background: crop.color }}>
                {crop.icon}
              </div>
              <div style={styles.cropNameHi}>{getCropName(crop)}</div>
              <div style={styles.cropNameEn}>{crop.en}</div>
              <div style={styles.cropArrow}>→</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.noResults}>
          <div style={styles.noResultsIcon}>🌱</div>
          <div style={styles.noResultsText}>
            {langKey === 'hindi' || langKey === 'marathi'
              ? 'कोई फसल नहीं मिली'
              : 'No crops found'}
          </div>
        </div>
      )}

      {/* Bottom spacing */}
      <div style={{ height: 80 }} />
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: '#f5f7fa',
    minHeight: '100vh',
  },
  header: {
    background:
      'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #43A047 100%)',
    padding: '60px 20px 28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: '0 0 28px 28px',
    boxShadow: '0 4px 20px rgba(46, 125, 50, 0.3)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  headerLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    objectFit: 'cover',
    border: '2px solid rgba(255,255,255,0.3)',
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
  headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },

  // Professional KALPA Card
  kalpaCard: {
    margin: '16px',
    background: 'linear-gradient(135deg, #2E7D32 0%, #43A047 100%)',
    borderRadius: 16,
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 4px 15px rgba(46, 125, 50, 0.3)',
  },
  kalpaCardLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  kalpaCardLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    objectFit: 'cover',
    border: '2px solid rgba(255,255,255,0.5)',
  },
  kalpaCardContent: {
    flex: 1,
  },
  kalpaCardTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: 'white',
  },
  kalpaCardSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  kalpaCardBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  kalpaCardBtnIcon: {
    fontSize: 20,
  },

  // Section Headers
  sectionHeader: {
    padding: '0 16px',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a1a1a',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  sectionIcon: {
    fontSize: 16,
  },
  sectionTitleExplore: {
    fontSize: 15,
    fontWeight: 700,
    color: '#2E7D32',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  cropCount: {
    fontSize: 12,
    color: '#888',
    fontWeight: 500,
  },

  // Search Bar Styles
  searchContainer: {
    margin: '12px 16px',
    background: 'white',
    borderRadius: 12,
    padding: '10px 16px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
    opacity: 0.6,
  },
  searchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: 14,
    color: '#333',
    background: 'transparent',
  },
  clearBtn: {
    background: '#ddd',
    border: 'none',
    borderRadius: '50%',
    width: 22,
    height: 22,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: 12,
    color: '#666',
  },

  // No Results
  noResults: {
    padding: 40,
    textAlign: 'center',
  },
  noResultsIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  noResultsText: {
    fontSize: 14,
    color: '#888',
  },

  // Crop Card with arrow
  cropArrow: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 16,
    color: '#4CAF50',
    opacity: 0.6,
  },

  kalpaBar: {
    margin: '14px 16px 0',
    background: '#e8f5e9',
    border: '1px solid #c8e6c9',
    borderRadius: 12,
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  kalpaLogo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    objectFit: 'cover',
  },
  kalpaContent: {
    flex: 1,
  },
  kalpaTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#2E7D32',
  },
  kalpaTagline: {
    fontSize: 11,
    color: '#2E7D32',
    opacity: 0.8,
    marginTop: 2,
  },
  kalpaRight: {
    display: 'flex',
    alignItems: 'center',
  },
  kalpaSpeak: {
    fontSize: 20,
  },
  kalpaIcon: { fontSize: 18 },
  kalpaText: { fontSize: 14, fontWeight: 600, color: '#2E7D32' },
  kalpaSub: { fontSize: 12, color: '#2E7D32', opacity: 0.8, marginTop: 2 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a1a1a',
    margin: '16px 16px 8px',
  },
  exploreTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#2E7D32',
    margin: '16px 16px 8px',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    padding: '0 16px',
  },
  cropCard: {
    background: 'white',
    borderRadius: 16,
    padding: '20px 12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    cursor: 'pointer',
    position: 'relative',
  },
  cropIconBg: {
    width: 64,
    height: 64,
    background: '#e8f5e9',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 28,
    marginBottom: 10,
  },
  cropNameHi: { fontSize: 16, fontWeight: 700, color: '#1a1a1a' },
  cropNameEn: { fontSize: 12, color: '#666', marginTop: 2 },

  // Detail screen styles
  detailContent: {
    padding: 16,
    paddingBottom: 32,
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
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
  infoIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  infoLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: 500,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: 700,
    color: '#2E7D32',
    marginTop: 4,
    textAlign: 'center',
  },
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
    marginBottom: 10,
  },
  soilType: {
    fontSize: 14,
    color: '#666',
    background: '#f5f5f5',
    padding: '10px 14px',
    borderRadius: 8,
  },

  // Organic Farming Section
  organicSection: {
    background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  organicTitleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  organicTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1B5E20',
  },
  organicSpeakBtn: {
    background: '#2E7D32',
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
  organicItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 10,
    background: 'white',
    padding: 12,
    borderRadius: 10,
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  organicLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: '#2E7D32',
    marginBottom: 4,
  },
  organicValue: {
    fontSize: 12,
    color: '#555',
    lineHeight: 1.5,
  },
  organicTipBox: {
    background: '#1B5E20',
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  organicTipLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: '#A5D6A7',
    marginBottom: 8,
  },
  organicTipText: {
    fontSize: 13,
    color: 'white',
    lineHeight: 1.5,
  },

  // Tips Section
  tipsSection: {
    marginBottom: 16,
  },
  tipsTitleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a1a1a',
  },
  tipsSpeakBtn: {
    background: '#2E7D32',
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
  tipItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
    background: 'white',
    padding: 12,
    borderRadius: 10,
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  },
  tipNumber: {
    width: 24,
    height: 24,
    background: '#2E7D32',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
  },
  tipText: {
    fontSize: 13,
    color: '#444',
    lineHeight: 1.5,
  },
  visualSection: {
    marginBottom: 16,
  },
  visualTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: 12,
  },
  visualGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr 1fr',
    gap: 10,
  },
  visualCard: {
    background: 'white',
    borderRadius: 12,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  visualEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  visualLabel: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
};

export default CropScreen;
