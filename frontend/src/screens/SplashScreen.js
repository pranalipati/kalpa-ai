import React, { useEffect, useState } from 'react';
import { speakHindi } from '../services/pollyService';
import logo from '../image/logo1.png';

function SplashScreen({ navigate }) {
  const [welcomePlayed, setWelcomePlayed] = useState(false);
  const [askedUnlock, setAskedUnlock] = useState(false);
  const playRef = React.useRef(false); // avoid double-run in StrictMode

  // play welcome TTS once and mark when done
  useEffect(() => {
    if (playRef.current) return;
    playRef.current = true;
    const play = async () => {
      await speakHindi(
        'नमस्ते! कल्पा में आपका स्वागत है। आपका डिजिटल कृषि मित्र।',
        { wait: true },
      );
      // small confirmation sound after welcome
      await speakHindi(' ', { wait: true });
      setWelcomePlayed(true);
    };
    play();
  }, []);

  // navigate after audio has actually played
  useEffect(() => {
    if (welcomePlayed) {
      setTimeout(() => navigate('welcome'), 500);
    }
  }, [welcomePlayed, navigate]);

  // attempt to unlock audio when user taps
  const handleTap = () => {
    if (welcomePlayed) return;
    if (!askedUnlock) {
      setAskedUnlock(true);
      const silent = new Audio(
        'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAAFAAABAAACAkQBAw==',
      );
      silent.volume = 0;
      silent.play().catch(() => {});
    }
  };

  return (
    <div style={styles.container} onClick={handleTap}>
      <div style={styles.logoBox}>
        <img src={logo} alt="Kalpa Logo" style={styles.logoImage} />
      </div>
      <div style={styles.title}>KALPA</div>
      <div style={styles.titleHindi}>कल्पा</div>
      <div style={styles.subtitle}>आपका डिजिटल कृषि मित्र</div>
      <div style={styles.bharat}>for Bharat 🇮🇳</div>
      {/* prompt user to tap for audio if not yet played */}
      {!welcomePlayed && (
        <div style={styles.tapHint}>
          टैप करें आवाज़ सुनने के लिए / Tap anywhere to enable sound
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f7fdf7',
    minHeight: '100vh',
    padding: '40px 20px',
  },
  logoBox: {
    width: 140,
    height: 140,
    background: 'transparent',
    borderRadius: 32,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 32px rgba(76,175,80,0.3)',
    position: 'relative',
    marginBottom: 8,
  },
  logoImage: {
    width: 110,
    height: 110,
    objectFit: 'contain',
    borderRadius: 20,
  },
  soundBadge: {
    position: 'absolute',
    bottom: -14,
    right: -14,
    width: 40,
    height: 40,
    background: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  title: {
    fontSize: 52,
    fontWeight: 800,
    color: '#2E7D32',
    letterSpacing: -1,
    marginTop: 24,
  },
  titleHindi: {
    fontSize: 26,
    fontWeight: 700,
    color: '#2E7D32',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 17,
    color: '#444',
    marginTop: 8,
  },
  bharat: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: 600,
    marginTop: 12,
  },
  tapHint: {
    marginTop: 24,
    fontSize: 14,
    color: '#666',
    opacity: 0.8,
  },
  langRow: {
    display: 'flex',
    gap: 10,
    marginTop: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  langBadge: {
    background: '#e8f5e9',
    border: '1px solid #4CAF50',
    borderRadius: 20,
    padding: '6px 14px',
    fontSize: 14,
    fontWeight: 600,
    color: '#2E7D32',
  },
  voiceBar: {
    marginTop: 24,
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 500,
  },
};

export default SplashScreen;
