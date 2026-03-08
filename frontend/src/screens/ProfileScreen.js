import React from 'react';
import { getLang } from '../languages';

// Translation mappings for content not in lang.ui
const translations = {
  english: {
    minutes: 'min',
    hours: 'hrs',
    seasonalTip: 'Rabi crop season - sow in November',
  },
  hindi: {
    minutes: 'मिनट',
    hours: 'घंटे',
    seasonalTip: 'रबी फसल का मौसम - नवंबर में बुआई करें',
  },
  kannada: {
    minutes: 'ನಿಮಿಷ',
    hours: 'ಗಂಟೆ',
    seasonalTip: 'ರಬಿ ಬೆಳೆ ಋತು - ನವೆಂಬರ್‌ನಲ್ಲಿ ಬಿತ್ತನೆ ಮಾಡಿ',
  },
  marathi: {
    minutes: 'मिनिटे',
    hours: 'तास',
    seasonalTip: 'रब्बी हंगाम - नोव्हेंबरमध्ये पेरणी करा',
  },
  telugu: {
    minutes: 'నిమిషాలు',
    hours: 'గంటలు',
    seasonalTip: 'రబీ పంట సీజన్ - నవంబర్‌లో విత్తండి',
  },
};

function ProfileScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const t = translations[langKey] || translations.hindi;

  // Default name based on language
  const defaultName =
    langKey === 'english'
      ? 'Farmer'
      : langKey === 'kannada'
        ? 'ರೈತ'
        : langKey === 'marathi'
          ? 'शेतकरी'
          : langKey === 'telugu'
            ? 'Rythu'
            : 'किसान';

  const name = farmerData?.name || defaultName;
  const village = farmerData?.village || '';
  const phone = farmerData?.phone || '';
  const crops = farmerData?.crops || '';
  const farms = farmerData?.farms || [];
  const district = farmerData?.district || '';

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.avatar}>👤</div>
        <div style={styles.name}>{name}</div>
        <div style={styles.location}>
          📍 {village}
          {district ? `, ${district}` : ''}
        </div>
      </div>
      <div style={styles.card}>
        <div style={styles.cardTitleRow}>
          <span style={styles.cardTitle}>{lang.ui.identity}</span>
          <span style={styles.editLink}>{lang.ui.edit}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.name}</span>
          <span style={styles.infoVal}>{name}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.location}</span>
          <span style={styles.infoVal}>
            {village}
            {district ? `, ${district}` : ''}
          </span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.phone}</span>
          <span style={styles.infoVal}>{phone}</span>
        </div>
        {district && (
          <div style={styles.infoRow}>
            <span style={styles.infoKey}>District</span>
            <span style={styles.infoVal}>{district}</span>
          </div>
        )}
      </div>

      {/* Farm Details - Show all farms */}
      {farms.length > 0 && (
        <div style={styles.card}>
          <div style={styles.cardTitle}>
            {lang.ui.farmDetails} ({farms.length})
          </div>
          {farms.map((farm, index) => (
            <div key={index} style={styles.farmCard}>
              <div style={styles.farmHeader}>
                <span style={styles.farmNumber}>{index + 1}</span>
                <span style={styles.farmName}>
                  {farm.farmName || `Farm ${index + 1}`}
                </span>
              </div>
              <div style={styles.farmDetails}>
                {farm.farmSize && (
                  <div style={styles.farmDetailRow}>
                    <span style={styles.farmKey}>{lang.ui.farmSize}:</span>
                    <span style={styles.farmValue}>{farm.farmSize}</span>
                  </div>
                )}
                {farm.farmCrops && (
                  <div style={styles.farmDetailRow}>
                    <span style={styles.farmKey}>{lang.ui.farmsCrops}:</span>
                    <span style={styles.farmValue}>{farm.farmCrops}</span>
                  </div>
                )}
                {farm.farmSoil && (
                  <div style={styles.farmDetailRow}>
                    <span style={styles.farmKey}>{lang.ui.soilType}:</span>
                    <span style={styles.farmValue}>{farm.farmSoil}</span>
                  </div>
                )}
                {farm.farmWater && (
                  <div style={styles.farmDetailRow}>
                    <span style={styles.farmKey}>{lang.ui.waterSource}:</span>
                    <span style={styles.farmValue}>{farm.farmWater}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={styles.card}>
        <div style={styles.cardTitleRow}>
          <span style={styles.cardTitle}>{lang.ui.language}</span>
          <span style={styles.editLink}>{lang.ui.edit}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.language}</span>
          <span style={styles.infoVal}>{lang.name}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.farmsCrops}</span>
          <span style={styles.infoVal}>{crops}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.village}</span>
          <span style={styles.infoVal}>{village}</span>
        </div>
      </div>
      <div style={styles.card}>
        <div style={styles.cardTitle}>{lang.ui.appUsage}</div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.today}</span>
          <span style={styles.usageVal}>24 {t.minutes}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoKey}>{lang.ui.thisWeek}</span>
          <span style={styles.usageVal}>2.8 {t.hours}</span>
        </div>
      </div>
      <div style={styles.seasonal}>
        <div style={styles.seasonalTitle}>{lang.ui.seasonalTip}</div>
        <div style={styles.seasonalText}>{t.seasonalTip}</div>
      </div>
      <div style={styles.btnRow}>
        <button style={styles.settingsBtn} onClick={() => navigate('settings')}>{lang.ui.settings}</button>
        <button style={styles.settingsBtn} onClick={() => navigate('help')}>{lang.ui.help}</button>
      </div>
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
    background: 'linear-gradient(160deg, #2E7D32, #43A047)',
    padding: '48px 20px 36px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: '0 0 28px 28px',
  },
  avatar: {
    width: 90,
    height: 90,
    background: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 40,
    marginBottom: 14,
    boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
  },
  name: { fontSize: 24, fontWeight: 800, color: 'white' },
  location: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  card: {
    margin: '14px 16px 0',
    background: 'white',
    borderRadius: 16,
    padding: 18,
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  },
  cardTitleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: 14,
    display: 'block',
  },
  editLink: {
    fontSize: 13,
    color: '#2E7D32',
    fontWeight: 600,
    cursor: 'pointer',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '11px 0',
    borderBottom: '1px solid #f5f5f5',
  },
  infoKey: { fontSize: 14, color: '#666' },
  infoVal: { fontSize: 14, fontWeight: 600, color: '#1a1a1a' },
  usageVal: { fontSize: 16, fontWeight: 700, color: '#2E7D32' },
  seasonal: {
    margin: '12px 16px 0',
    background: '#FFFDE7',
    border: '1.5px solid #FFF176',
    borderRadius: 16,
    padding: '16px 18px',
  },
  seasonalTitle: { fontSize: 16, fontWeight: 700, color: '#F57F17' },
  seasonalText: { fontSize: 14, color: '#555', marginTop: 8, lineHeight: 1.5 },
  btnRow: { display: 'flex', gap: 12, padding: '12px 16px 0' },
  settingsBtn: {
    flex: 1,
    background: 'white',
    border: '1.5px solid #e0e0e0',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    fontWeight: 600,
    color: '#333',
    cursor: 'pointer',
  },
  // Farm card styles
  farmCard: {
    background: '#f8f9fa',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    border: '1px solid #e0e0e0',
  },
  farmHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  farmNumber: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    background: '#2E7D32',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 700,
  },
  farmName: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a1a1a',
  },
  farmDetails: {
    paddingLeft: 38,
  },
  farmDetailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: '1px solid #eee',
  },
  farmKey: {
    fontSize: 13,
    color: '#666',
  },
  farmValue: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1a1a1a',
  },
};

export default ProfileScreen;
