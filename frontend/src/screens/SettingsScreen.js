import React, { useState, useEffect } from 'react';
import { getLang } from '../languages';
import logo from '../image/logo1.png';

function SettingsScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);

  // State for alarm settings
  const [settings, setSettings] = useState({
    weatherAlert: true,
    irrigationReminder: true,
    marketPriceAlert: false,
    cropReminder: true,
    weatherTime: '06:00',
    irrigationTime: '07:00',
    marketTime: '08:00',
    cropTime: '09:00',
  });

  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleTimeChange = (key, time) => {
    setSettings((prev) => ({
      ...prev,
      [key]: time,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    // Save to localStorage or API
    localStorage.setItem('kalpaSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Load settings on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('kalpaSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('profile')}>
          ←
        </button>
        <div style={styles.headerContent}>
          <img src={logo} alt="Kalpa Logo" style={styles.avatarLogo} />
          <div>
            <div style={styles.headerTitle}>{lang.ui.settingsTitle}</div>
            <div style={styles.headerSubtitle}>{lang.ui.alarmSettings}</div>
          </div>
        </div>
        <div style={{ width: 40 }}></div>
      </div>

      <div style={styles.content}>
        {/* Daily Environment Section */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>{lang.ui.dailyEnvironment}</div>

          <div style={styles.settingItem}>
            <div style={styles.settingInfo}>
              <div style={styles.settingIcon}>🌤️</div>
              <div>
                <div style={styles.settingLabel}>{lang.ui.weatherAlert}</div>
                <div style={styles.settingDesc}>{lang.ui.setTime}</div>
              </div>
            </div>
            <div style={styles.settingControl}>
              <input
                type="time"
                style={styles.timeInput}
                value={settings.weatherTime}
                onChange={(e) =>
                  handleTimeChange('weatherTime', e.target.value)
                }
                disabled={!settings.weatherAlert}
              />
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.weatherAlert}
                  onChange={() => handleToggle('weatherAlert')}
                />
                <span style={styles.slider}></span>
              </label>
            </div>
          </div>

          <div style={styles.settingItem}>
            <div style={styles.settingInfo}>
              <div style={styles.settingIcon}>📈</div>
              <div>
                <div style={styles.settingLabel}>
                  {lang.ui.marketPriceAlert}
                </div>
                <div style={styles.settingDesc}>{lang.ui.setTime}</div>
              </div>
            </div>
            <div style={styles.settingControl}>
              <input
                type="time"
                style={styles.timeInput}
                value={settings.marketTime}
                onChange={(e) => handleTimeChange('marketTime', e.target.value)}
                disabled={!settings.marketPriceAlert}
              />
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.marketPriceAlert}
                  onChange={() => handleToggle('marketPriceAlert')}
                />
                <span style={styles.slider}></span>
              </label>
            </div>
          </div>
        </div>

        {/* Daily Activity Section */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>{lang.ui.dailyActivity}</div>

          <div style={styles.settingItem}>
            <div style={styles.settingInfo}>
              <div style={styles.settingIcon}>💧</div>
              <div>
                <div style={styles.settingLabel}>
                  {lang.ui.irrigationReminder}
                </div>
                <div style={styles.settingDesc}>{lang.ui.setTime}</div>
              </div>
            </div>
            <div style={styles.settingControl}>
              <input
                type="time"
                style={styles.timeInput}
                value={settings.irrigationTime}
                onChange={(e) =>
                  handleTimeChange('irrigationTime', e.target.value)
                }
                disabled={!settings.irrigationReminder}
              />
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.irrigationReminder}
                  onChange={() => handleToggle('irrigationReminder')}
                />
                <span style={styles.slider}></span>
              </label>
            </div>
          </div>

          <div style={styles.settingItem}>
            <div style={styles.settingInfo}>
              <div style={styles.settingIcon}>🌾</div>
              <div>
                <div style={styles.settingLabel}>{lang.ui.cropReminder}</div>
                <div style={styles.settingDesc}>{lang.ui.setTime}</div>
              </div>
            </div>
            <div style={styles.settingControl}>
              <input
                type="time"
                style={styles.timeInput}
                value={settings.cropTime}
                onChange={(e) => handleTimeChange('cropTime', e.target.value)}
                disabled={!settings.cropReminder}
              />
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.cropReminder}
                  onChange={() => handleToggle('cropReminder')}
                />
                <span style={styles.slider}></span>
              </label>
            </div>
          </div>
        </div>

        <button style={styles.saveBtn} onClick={handleSave}>
          {lang.ui.saveSettings}
        </button>

        {saved && (
          <div style={styles.savedMessage}>✓ {lang.ui.settingsSaved}</div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: '#f0faf0',
    minHeight: '100dvh',
    maxHeight: '100dvh',
    overflow: 'hidden',
  },
  header: {
    background: 'linear-gradient(160deg, #2E7D32, #43A047)',
    padding: '48px 16px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  avatarLogo: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    objectFit: 'cover',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    overflow: 'auto',
    padding: 16,
  },
  section: {
    background: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottom: '1px solid #eee',
  },
  settingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f5f5f5',
  },
  settingInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    fontSize: 24,
    width: 40,
    height: 40,
    background: '#e8f5e9',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: 600,
    color: '#1a1a1a',
  },
  settingDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  settingControl: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  timeInput: {
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid #ddd',
    fontSize: 14,
    background: '#f9f9f9',
    color: '#333',
  },
  switch: {
    position: 'relative',
    display: 'inline-block',
    width: 50,
    height: 28,
  },
  slider: {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ccc',
    transition: '0.4s',
    borderRadius: '28px',
  },
  saveBtn: {
    width: '100%',
    padding: 16,
    background: 'linear-gradient(160deg, #2E7D32, #43A047)',
    color: 'white',
    border: 'none',
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 8,
  },
  savedMessage: {
    textAlign: 'center',
    marginTop: 16,
    padding: 12,
    background: '#e8f5e9',
    color: '#2E7D32',
    borderRadius: 8,
    fontWeight: 600,
  },
};

export default SettingsScreen;
