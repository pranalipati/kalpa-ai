import React from 'react';
import { getLang } from '../languages';
import logo from '../image/logo1.png';

function WelcomeScreen({ navigate, langKey }) {
  const lang = getLang(langKey);

  const features = [
    {
      icon: '🤖',
      title:
        langKey === 'hindi'
          ? 'KALPA AI बॉट'
          : langKey === 'kannada'
            ? 'KALPA AI ಬಾಟ್'
            : langKey === 'marathi'
              ? 'KALPA AI बॉट'
              : langKey === 'telugu'
                ? 'KALPA AI bot'
                : 'KALPA AI Bot',
      desc:
        langKey === 'hindi'
          ? 'खेती के बारे में कुछ भी पूछें'
          : langKey === 'kannada'
            ? 'ಕೃಷಿ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ'
            : langKey === 'marathi'
              ? 'शेतीबद्दल काहीही विचारा'
              : langKey === 'telugu'
                ? 'agriculture gurinchi emi chaduvu'
                : 'Ask anything about farming',
      color: '#4CAF50',
    },
    {
      icon: '🏠',
      title:
        langKey === 'hindi'
          ? 'खेत किराया'
          : langKey === 'kannada'
            ? 'ತೋಟ ಬಾಡಿಗೆ'
            : langKey === 'marathi'
              ? 'शेत भाडे'
              : langKey === 'telugu'
                ? 'bhumi kiraya'
                : 'Farm Rent',
      desc:
        langKey === 'hindi'
          ? 'अपना खेत किराये पर दें या खेत लें'
          : langKey === 'kannada'
            ? 'ನಿಮ್ಮ ತೋಟವನ್ನು ಬಾಡಿಗೆಗೆ ಕೊಡಿ ಅಥವಾ ತೋಟ ಪಡೆಯಿರಿ'
            : langKey === 'marathi'
              ? 'तुमचे शेत भाडे द्या किंवा शेत घ्या'
              : langKey === 'telugu'
                ? 'mi bhumi kiraya ivvu or bhumi teshuko'
                : 'Rent your farm or find farms',
      color: '#FF9800',
    },
    {
      icon: '💰',
      title:
        langKey === 'hindi'
          ? 'अतिरिक्त कमाई'
          : langKey === 'kannada'
            ? 'ಹೆಚ್ಚುವರಿ ಆದಾಯ'
            : langKey === 'marathi'
              ? 'अतिरिक्त उत्पन्न'
              : langKey === 'telugu'
                ? 'extra income'
                : 'Extra Income',
      desc:
        langKey === 'hindi'
          ? 'मुर्गी पालन, मछली पालन, वर्मीकम्पोस्ट'
          : langKey === 'kannada'
            ? 'ಕೋಳಿ ಸಾಕುವುದು, ಮೀನು ಸಾಕುವುದು, ವರ್ಮಿಕಂಪೋಸ್ಟ್'
            : langKey === 'marathi'
              ? 'पाळणी, मासे पालन, वर्मीकम्पोस्ट'
              : langKey === 'telugu'
                ? 'chicken pidhi, fish pidhi, vermicompost'
                : 'Poultry, Fish farming, Vermicompost',
      color: '#9C27B0',
    },
    {
      icon: '🌾',
      title:
        langKey === 'hindi'
          ? 'मंडी भाव'
          : langKey === 'kannada'
            ? 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ'
            : langKey === 'marathi'
              ? 'बाजार भाव'
              : langKey === 'telugu'
                ? 'mandi bhaw'
                : 'Market Prices',
      desc:
        langKey === 'hindi'
          ? 'आज के सभी मंडी भाव देखें'
          : langKey === 'kannada'
            ? 'ಇಂದಿನ ಎಲ್ಲಾ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ನೋಡಿ'
            : langKey === 'marathi'
              ? 'आजचे सर्व बाजार भाव पहा'
              : langKey === 'telugu'
                ? 'idhigo ela mandi bhawlani choodaru'
                : "Check today's market prices",
      color: '#E91E63',
    },
    {
      icon: '🌤️',
      title:
        langKey === 'hindi'
          ? 'मौसम'
          : langKey === 'kannada'
            ? 'ಹವಾಮಾನ'
            : langKey === 'marathi'
              ? 'हवामान'
              : langKey === 'telugu'
                ? 'vathavam'
                : 'Weather',
      desc:
        langKey === 'hindi'
          ? 'अपने खेत का मौसम जानें'
          : langKey === 'kannada'
            ? 'ನಿಮ್ಮ ತೋಟದ ಹವಾಮಾನವನ್ನು ತಿಳಿಯಿರಿ'
            : langKey === 'marathi'
              ? 'तुमच्या शेताचे हवामान जाणून घ्या'
              : langKey === 'telugu'
                ? 'mi khetam vathavam telusu'
                : 'Know your farm weather',
      color: '#00BCD4',
    },
    {
      icon: '📊',
      title:
        langKey === 'hindi'
          ? 'फसल विश्लेषण'
          : langKey === 'kannada'
            ? 'ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ'
            : langKey === 'marathi'
              ? 'पिक विश्लेषण'
              : langKey === 'telugu'
                ? 'crop analysis'
                : 'Crop Analysis',
      desc:
        langKey === 'hindi'
          ? 'अपनी फसल का विश्लेषण करें'
          : langKey === 'kannada'
            ? 'ನಿಮ್ಮ ಬೆಳೆಯ ವಿಶ್ಲೇಷಣೆ ಮಾಡಿ'
            : langKey === 'marathi'
              ? 'तुमच्या पिकाचे विश्लेषण करा'
              : langKey === 'telugu'
                ? 'na crop analysis chesko'
                : 'Analyze your crop',
      color: '#3F51B5',
    },
  ];

  return (
    <div style={styles.container}>
      {/* Logo and Title */}
      <div style={styles.header}>
        <div style={styles.logoContainer}>
          <img src={logo} alt="Kalpa Logo" style={styles.logoImage} />
        </div>
        <h1 style={styles.title}>KALPA</h1>
        <p style={styles.tagline}>
          {lang.ui.tagline || 'Your Digital Farming Partner'}
        </p>
      </div>

      {/* Features Grid */}
      <div style={styles.featuresContainer}>
        <h2 style={styles.featuresTitle}>
          {langKey === 'hindi'
            ? 'सभी सुविधाएं'
            : langKey === 'kannada'
              ? 'ಎಲ್ಲಾ ಸೌಲಭ್ಯಗಳು'
              : langKey === 'marathi'
                ? 'सर्व सुविधा'
                : langKey === 'telugu'
                  ? 'ela samacharu'
                  : 'All Features'}
        </h2>

        <div style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{ ...styles.featureCard, borderLeftColor: feature.color }}
            >
              <div style={styles.featureIcon}>{feature.icon}</div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>{feature.title}</div>
                <div style={styles.featureDesc}>{feature.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div style={styles.footer}>
        <button
          style={styles.continueBtn}
          onClick={() => navigate('onboarding')}
        >
          {langKey === 'hindi'
            ? 'जारी रखें →'
            : langKey === 'kannada'
              ? 'ಮುಂದುವರಿಸಿ →'
              : langKey === 'marathi'
                ? 'पुढे चालू ठेवा →'
                : langKey === 'telugu'
                  ? 'Mari pettu →'
                  : 'Continue →'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#f0faf0',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    padding: '30px 0',
  },
  logoContainer: {
    width: '90px',
    height: '90px',
    backgroundColor: '#2E7D32',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
    boxShadow: '0 4px 20px rgba(76, 175, 80, 0.4)',
  },
  logoImage: {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
    borderRadius: '12px',
    backgroundColor: 'white',
    padding: '4px',
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#2E7D32',
    margin: 0,
  },
  tagline: {
    fontSize: '16px',
    color: '#666',
    margin: '8px 0 0 0',
  },
  featuresContainer: {
    flex: 1,
  },
  featuresTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '16px',
    textAlign: 'center',
  },
  featuresGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  featureCard: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '16px',
    borderLeft: '4px solid',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  featureIcon: {
    fontSize: '32px',
    marginRight: '16px',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px',
  },
  featureDesc: {
    fontSize: '13px',
    color: '#666',
    lineHeight: '1.4',
  },
  footer: {
    padding: '20px 0',
    textAlign: 'center',
  },
  continueBtn: {
    backgroundColor: '#2E7D32',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '16px 48px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
  },
};

export default WelcomeScreen;
