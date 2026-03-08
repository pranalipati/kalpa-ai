import React, { useState, useEffect } from 'react';
import { getLang } from '../languages';
import { speakHindi } from '../services/pollyService';
import { startListening } from '../services/speechService';

function FarmRentScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const [activeTab, setActiveTab] = useState('find');
  const [farms, setFarms] = useState([]);
  const [myFarms, setMyFarms] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFarm, setNewFarm] = useState({
    name: '',
    size: '',
    price: '',
    type: 'irrigated',
    description: '',
    village: '',
  });
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [currentField, setCurrentField] = useState('');

  const getFarmsData = () => {
    const farmsData = {
      english: [
        { id: 1, name: 'North Farm', size: '5 acres', price: '₹50,000/year', type: 'Irrigated', village: 'Rampur', owner: 'Ram Singh', phone: '9876543210', soil: 'Black Soil', water: 'Canal' },
        { id: 2, name: 'South Orchard', size: '3 acres', price: '₹35,000/year', type: 'Irrigated', village: 'Pipriya', owner: 'Shyam Lal', phone: '8765432109', soil: 'Red Soil', water: 'Well' },
        { id: 3, name: 'East Field', size: '10 acres', price: '₹80,000/year', type: 'Rainfed', village: 'Hanuman', owner: 'Gopal', phone: '7654321098', soil: 'Sandy', water: 'Rain' },
      ],
      hindi: [
        { id: 1, name: 'उत्तर का खेत', size: '5 एकड़', price: '₹50,000/साल', type: 'सिंचित', village: 'रामपुर', owner: 'राम सिंह', phone: '9876543210', soil: 'काली मिट्टी', water: 'नहर' },
        { id: 2, name: 'दक्षिण का बागान', size: '3 एकड़', price: '₹35,000/साल', type: 'सिंचित', village: 'गांव पिपरिया', owner: 'श्याम लाल', phone: '8765432109', soil: 'लाल मिट्टी', water: 'कुएं' },
        { id: 3, name: 'पूर्वी खेत', size: '10 एकड़', price: '₹80,000/साल', type: 'बारानी', village: 'कस्बा हनुमान', owner: 'गोपाल जी', phone: '7654321098', soil: 'बलुआ', water: 'बारिश' },
      ],
      marathi: [
        { id: 1, name: 'उत्तर शेत', size: '5 एकर', price: '₹50,000/वर्ष', type: 'सिंचित', village: 'रामपूर', owner: 'राम सिंग', phone: '9876543210', soil: 'काळी माती', water: 'कालवा' },
        { id: 2, name: 'दक्षिण बाग', size: '3 एकर', price: '₹35,000/वर्ष', type: 'सिंचित', village: 'पिपरिया', owner: 'श्याम लाल', phone: '8765432109', soil: 'लाल माती', water: 'विहीर' },
        { id: 3, name: 'पूर्व शेत', size: '10 एकर', price: '₹80,000/वर्ष', type: 'पावसावर', village: 'हनुमान', owner: 'गोपाल', phone: '7654321098', soil: 'वालूक', water: 'पाऊस' },
      ],
      kannada: [
        { id: 1, name: 'ಉತ್ತರ ಕೃಷಿ ಭೂಮಿ', size: '5 ಎಕರೆ', price: '₹50,000/ವರ್ಷ', type: 'ನೀರಾವರಿ', village: 'ರಾಮಪುರ', owner: 'ರಾಮ ಸಿಂಗ್', phone: '9876543210', soil: 'ಕಪ್ಪು ಮಣ್ಣು', water: 'ಕಾಲುವೆ' },
        { id: 2, name: 'ದಕ್ಷಿಣ ತೋಟ', size: '3 ಎಕರೆ', price: '₹35,000/ವರ್ಷ', type: 'ನೀರಾವರಿ', village: 'ಪಿಪರಿಯಾ', owner: 'ಶ್ಯಾಮ ಲಾಲ್', phone: '8765432109', soil: 'ಕೆಂಪು ಮಣ್ಣು', water: 'ಬಾವಿ' },
        { id: 3, name: 'ಪೂರ್ವ ಭೂಮಿ', size: '10 ಎಕರೆ', price: '₹80,000/ವರ್ಷ', type: 'ಮಳೆಯಾಧಾರಿತ', village: 'ಹನುಮಾನ್', owner: 'ಗೋಪಾಲ್', phone: '7654321098', soil: 'ಮರಳು', water: 'ಮಳೆ' },
      ],
    };
    return farmsData[langKey] || farmsData.hindi;
  };

  useEffect(() => {
    setFarms(getFarmsData());
  }, [langKey]);

  const handleListen = (field) => {
    if (listening) return;
    setListening(true);
    setCurrentField(field);
    setHeard('');
    startListening(
      langKey,
      (text, isFinal) => {
        if (isFinal) {
          setHeard(text);
          setNewFarm({ ...newFarm, [field]: text });
          setListening(false);
        }
      },
      (error) => { console.error(error); setListening(false); },
      () => { setListening(false); }
    );
  };

  const handleSpeak = (text) => {
    speakHindi(text, { voice: lang.pollyVoice, language: lang.pollyLanguage });
  };

  const handleSubmitFarm = () => {
    const farm = {
      ...newFarm,
      id: Date.now(),
      owner: farmerData?.name || 'Unknown',
      phone: farmerData?.phone || '',
    };
    setMyFarms([...myFarms, farm]);
    setShowAddForm(false);
    setNewFarm({ name: '', size: '', price: '', type: 'irrigated', description: '', village: '' });
    handleSpeak(lang.ui.farmListed);
  };

  const handleContact = (farm) => {
    handleSpeak(`${lang.ui.contactOwner} ${farm.owner}`);
    alert(`${lang.ui.contactOwner}: ${farm.owner}\n${lang.phone}: ${farm.phone}`);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('home')}>←</button>
        <h2 style={styles.title}>{lang.ui.farmRent}</h2>
        <div style={{ width: 40 }}></div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={activeTab === 'find' ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab('find')}
        >
          {lang.ui.findFarm}
        </button>
        <button
          style={activeTab === 'list' ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab('list')}
        >
          {lang.ui.rentMyFarm}
        </button>
      </div>

      {/* Find Farm Tab */}
      {activeTab === 'find' && (
        <div style={styles.content}>
          <p style={styles.subtitle}>{lang.ui.availableFarms}</p>
          {farms.map((farm) => (
            <div key={farm.id} style={styles.farmCard}>
              <div style={styles.farmHeader}>
                <h3 style={styles.farmName}>{farm.name}</h3>
                <span style={styles.farmPrice}>{farm.price}</span>
              </div>
              <div style={styles.farmDetails}>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.farmSize}:</span>
                  <span style={styles.detailValue}>{farm.size}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.farmType}:</span>
                  <span style={styles.detailValue}>{farm.type}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.village}:</span>
                  <span style={styles.detailValue}>{farm.village}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.soilType}:</span>
                  <span style={styles.detailValue}>{farm.soil}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.waterSource}:</span>
                  <span style={styles.detailValue}>{farm.water}</span>
                </div>
                <div style={styles.detailRow}>
                  <span style={styles.detailLabel}>{lang.ui.identity}:</span>
                  <span style={styles.detailValue}>{farm.owner}</span>
                </div>
              </div>
              <div style={styles.farmActions}>
                <button
                  style={styles.listenBtn}
                  onClick={() => handleSpeak(`${farm.name}, ${farm.size}, ${farm.price}`)}
                >
                  🔊 {lang.ui.listen}
                </button>
                <button style={styles.contactBtn} onClick={() => handleContact(farm)}>
                  📞 {lang.ui.contactOwner}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List Farm Tab */}
      {activeTab === 'list' && (
        <div style={styles.content}>
          {!showAddForm ? (
            <div>
              <button style={styles.addFarmBtn} onClick={() => setShowAddForm(true)}>
                + {lang.ui.submitForRent}
              </button>
              {myFarms.length > 0 && (
                <div>
                  <p style={styles.subtitle}>{lang.ui.myFarmsForRent}</p>
                  {myFarms.map((farm) => (
                    <div key={farm.id} style={styles.farmCard}>
                      <div style={styles.farmHeader}>
                        <h3 style={styles.farmName}>{farm.name}</h3>
                        <span style={styles.farmPrice}>{farm.price}</span>
                      </div>
                      <div style={styles.farmDetails}>
                        <div style={styles.detailRow}>
                          <span style={styles.detailLabel}>{lang.ui.farmSize}:</span>
                          <span style={styles.detailValue}>{farm.size}</span>
                        </div>
                        <div style={styles.detailRow}>
                          <span style={styles.detailLabel}>{lang.ui.village}:</span>
                          <span style={styles.detailValue}>{farm.village}</span>
                        </div>
                      </div>
                      <div style={styles.statusBadge}>✓ {lang.ui.farmListed}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div style={styles.form}>
              <h3 style={styles.formTitle}>{lang.ui.submitForRent}</h3>

              {/* Farm Name */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.farmDetails} Name</label>
                <div style={styles.inputRow}>
                  <input
                    style={styles.input}
                    value={newFarm.name}
                    onChange={(e) => setNewFarm({ ...newFarm, name: e.target.value })}
                    placeholder="Enter farm name"
                  />
                  <button style={styles.micBtn} onClick={() => handleListen('name')}>🎤</button>
                </div>
                {listening && currentField === 'name' && (
                  <p style={styles.listening}>{lang.ui.listening}</p>
                )}
              </div>

              {/* Farm Size */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.farmSize}</label>
                <div style={styles.inputRow}>
                  <input
                    style={styles.input}
                    value={newFarm.size}
                    onChange={(e) => setNewFarm({ ...newFarm, size: e.target.value })}
                    placeholder="e.g., 5 एकड़"
                  />
                  <button style={styles.micBtn} onClick={() => handleListen('size')}>🎤</button>
                </div>
              </div>

              {/* Rent Price */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.rentPrice}</label>
                <div style={styles.inputRow}>
                  <input
                    style={styles.input}
                    value={newFarm.price}
                    onChange={(e) => setNewFarm({ ...newFarm, price: e.target.value })}
                    placeholder="e.g., 50000"
                  />
                  <button style={styles.micBtn} onClick={() => handleListen('price')}>🎤</button>
                </div>
              </div>

              {/* Farm Type */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.farmType}</label>
                <select
                  style={styles.select}
                  value={newFarm.type}
                  onChange={(e) => setNewFarm({ ...newFarm, type: e.target.value })}
                >
                  <option value="irrigated">{lang.ui.irrigated}</option>
                  <option value="dry">{lang.ui.dry}</option>
                </select>
              </div>

              {/* Village */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.village}</label>
                <div style={styles.inputRow}>
                  <input
                    style={styles.input}
                    value={newFarm.village}
                    onChange={(e) => setNewFarm({ ...newFarm, village: e.target.value })}
                    placeholder="Village name"
                  />
                  <button style={styles.micBtn} onClick={() => handleListen('village')}>🎤</button>
                </div>
              </div>

              {/* Description */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>{lang.ui.description}</label>
                <textarea
                  style={styles.textarea}
                  value={newFarm.description}
                  onChange={(e) => setNewFarm({ ...newFarm, description: e.target.value })}
                  placeholder="Describe your farm..."
                />
              </div>

              {/* Buttons */}
              <div style={styles.formButtons}>
                <button style={styles.cancelBtn} onClick={() => setShowAddForm(false)}>
                  {lang.ui.notInterested}
                </button>
                <button style={styles.submitBtn} onClick={handleSubmitFarm}>
                  {lang.ui.submitForRent}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#F5F5F5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  header: { backgroundColor: '#2E7D32', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  backBtn: { background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer' },
  title: { color: 'white', fontSize: '18px', fontWeight: '600', margin: 0 },
  tabs: { display: 'flex', backgroundColor: 'white', padding: '8px', gap: '8px' },
  tab: { flex: 1, padding: '12px', border: 'none', backgroundColor: '#F0F0F0', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#666', cursor: 'pointer' },
  activeTab: { flex: 1, padding: '12px', border: 'none', backgroundColor: '#2E7D32', color: 'white', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  content: { padding: '16px' },
  subtitle: { fontSize: '14px', color: '#666', marginBottom: '12px' },
  farmCard: { backgroundColor: 'white', borderRadius: '12px', padding: '16px', marginBottom: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  farmHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  farmName: { fontSize: '16px', fontWeight: '700', color: '#333', margin: 0 },
  farmPrice: { fontSize: '16px', fontWeight: '700', color: '#2E7D32' },
  farmDetails: { marginBottom: '12px' },
  detailRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #F0F0F0' },
  detailLabel: { fontSize: '13px', color: '#666' },
  detailValue: { fontSize: '13px', fontWeight: '600', color: '#333' },
  farmActions: { display: 'flex', gap: '8px', marginTop: '12px' },
  listenBtn: { flex: 1, padding: '10px', border: '1px solid #2E7D32', borderRadius: '8px', backgroundColor: 'white', color: '#2E7D32', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  contactBtn: { flex: 1, padding: '10px', border: 'none', borderRadius: '8px', backgroundColor: '#2E7D32', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  addFarmBtn: { width: '100%', padding: '16px', border: '2px dashed #2E7D32', borderRadius: '12px', backgroundColor: 'white', color: '#2E7D32', fontSize: '15px', fontWeight: '700', cursor: 'pointer', marginBottom: '16px' },
  statusBadge: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#E8F5E9', color: '#2E7D32', borderRadius: '12px', fontSize: '12px', fontWeight: '600', marginTop: '8px' },
  form: { backgroundColor: 'white', borderRadius: '12px', padding: '20px' },
  formTitle: { fontSize: '18px', fontWeight: '700', color: '#333', marginBottom: '20px', textAlign: 'center' },
  inputGroup: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '600', color: '#333', marginBottom: '6px' },
  inputRow: { display: 'flex', gap: '8px' },
  input: { flex: 1, padding: '12px', border: '1px solid #DDD', borderRadius: '8px', fontSize: '14px' },
  select: { width: '100%', padding: '12px', border: '1px solid #DDD', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white' },
  textarea: { width: '100%', padding: '12px', border: '1px solid #DDD', borderRadius: '8px', fontSize: '14px', minHeight: '80px', fontFamily: 'inherit' },
  micBtn: { width: '44px', height: '44px', border: 'none', borderRadius: '8px', backgroundColor: '#2E7D32', color: 'white', fontSize: '18px', cursor: 'pointer', flexShrink: 0 },
  listening: { color: '#E53935', fontSize: '12px', marginTop: '4px' },
  formButtons: { display: 'flex', gap: '12px', marginTop: '20px' },
  cancelBtn: { flex: 1, padding: '14px', border: '1px solid #DDD', borderRadius: '8px', backgroundColor: 'white', color: '#666', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  submitBtn: { flex: 1, padding: '14px', border: 'none', borderRadius: '8px', backgroundColor: '#2E7D32', color: 'white', fontSize: '14px', fontWeight: '700', cursor: 'pointer' },
};

export default FarmRentScreen;