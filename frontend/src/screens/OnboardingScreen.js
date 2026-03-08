import React, { useState, useEffect } from 'react';
import { saveFarmer, saveFarm } from '../services/dynamoService';
import { speakHindi } from '../services/pollyService';
import { getLang, detectLanguage, LANGUAGES } from '../languages';
import {
  isSpeechSupported,
  startListening,
  stopListening,
} from '../services/speechService';
import logo from '../image/logo1.png';

function OnboardingScreen({ navigate, setFarmerData, setLangKey, langKey }) {
  const [phase, setPhase] = useState('language');
  const [currentQ, setCurrentQ] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [profileAnswers, setProfileAnswers] = useState({});
  const [currentFarm, setCurrentFarm] = useState({});
  const [allFarms, setAllFarms] = useState([]);
  const [farmCount, setFarmCount] = useState(1);
  const [showAddFarm, setShowAddFarm] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [recognition, setRecognition] = useState(null);

  const lang = getLang(langKey);
  const questions =
    phase === 'profile' ? lang.questions.profile : lang.questions.farm;
  const question = phase === 'language' ? null : questions[currentQ];
  const totalQ = phase === 'language' ? 1 : questions.length;
  const progress =
    phase === 'language' ? 0 : Math.round(((currentQ + 1) / totalQ) * 100);

  useEffect(() => {
    if (phase === 'language') {
      speakHindi(lang.ui.selectLanguage, {
        voice: lang.pollyVoice,
        language: lang.pollyLanguage,
      });
    }
  }, [phase, langKey]);

  useEffect(() => {
    if (phase === 'language') return;
    if (!question) return;
    const timer = setTimeout(() => {
      speakHindi(question.text, {
        voice: lang.pollyVoice,
        language: lang.pollyLanguage,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [currentQ, phase, langKey]);

  const speakCurrentQuestion = () => {
    if (!question) return;
    speakHindi(question.text, {
      voice: lang.pollyVoice,
      language: lang.pollyLanguage,
    });
  };

  const startListeningHandler = async () => {
    if (listening) return;

    if (!isSpeechSupported()) {
      setSpeechError(
        'Speech not supported. Please use Chrome or Edge browser.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch (permError) {
      console.error('Microphone permission error:', permError);
      setSpeechError(
        'Microphone permission denied. Please allow microphone access.',
      );
      return;
    }

    setListening(true);
    setShowConfirm(false);
    setHeard('');
    setSpeechError('');

    let speechLang = langKey;
    // Map full language names to short codes for speech recognition
    const langCodeMap = {
      english: 'en',
      hindi: 'hi',
      kannada: 'kn',
      marathi: 'mr',
      telugu: 'te',
    };
    speechLang = langCodeMap[speechLang] || 'hi';

    if (phase === 'language') {
      speechLang = 'en';
    }

    try {
      const rec = startListening(
        speechLang,
        (transcript, isFinal) => {
          setHeard(transcript);

          if (isFinal && transcript) {
            setShowConfirm(true);
            setListening(false);
          }
        },
        (error) => {
          console.error('Speech error:', error);
          let errorMsg = 'Speech recognition error';
          if (error === 'no-speech') {
            errorMsg = 'No speech detected. Please try again.';
          } else if (error === 'audio-capture') {
            errorMsg = 'Microphone not found. Please check microphone.';
          } else if (error === 'not-allowed') {
            errorMsg = 'Microphone permission denied. Please allow access.';
          } else if (error === 'network') {
            errorMsg = 'Network error. Please check your internet.';
          }
          setSpeechError(errorMsg);
          setListening(false);
        },
        () => {
          // Don't show error message, just stop listening
          setListening(false);
        },
      );
      setRecognition(rec);
    } catch (e) {
      console.error('Failed to start speech recognition:', e);
      setListening(false);
      setSpeechError('Failed to start speech. Please try again.');
    }
  };

  const stopListeningHandler = () => {
    if (recognition) {
      stopListening(recognition);
      setRecognition(null);
    }
    setListening(false);
  };

  const confirmAnswer = () => {
    if (!heard.trim()) {
      setSpeechError('Please say something or type your answer.');
      return;
    }

    // Extract name from greeting patterns
    const extractName = (text) => {
      const lowerText = text.toLowerCase();

      // Patterns for name extraction in different languages
      const namePatterns = [
        // Hindi patterns
        /mera\s+naam\s+(.+?)(?:\s|$)/i,
        /main\s+(.+?)\s+bolta\s+hoon/i,
        /naam\s+(.+?)\s+hai/i,
        /(.+?)\s+hai/i,
        // English patterns
        /my\s+name\s+is\s+(.+?)(?:\s|$)/i,
        /i\s+am\s+(.+?)(?:\s|$)/i,
        // Kannada patterns
        /nanu\s+(.+?)/i,
        /nanna\s+hesaru\s+(.+?)/i,
        // Marathi patterns
        /maza\s+nav\s+(.+?)/i,
        /mi\s+(.+?)\s+ahot/i,
        // Telugu patterns
        /nenu\s+(.+?)\s+ani/i,
        /na\s+peru\s+(.+?)/i,
      ];

      for (const pattern of namePatterns) {
        const match = text.match(pattern);
        if (match && match[1]) {
          const name = match[1].trim();
          // Clean up the name (remove extra words)
          const cleanName = name
            .replace(/\s+(hu|ho|hai|hota|hu|tha|ata|thaam)\s*$/i, '')
            .trim();
          if (cleanName.length > 1 && cleanName.length < 30) {
            return cleanName;
          }
        }
      }

      // If no pattern matches, use the whole text if it looks like a name
      const words = text.trim().split(/\s+/);
      if (words.length <= 3 && words[0].length > 1) {
        return words[0];
      }

      return null;
    };

    if (phase === 'language') {
      const detected = detectLanguage(heard);
      setLangKey(detected);
      setPhase('profile');
      setCurrentQ(0);
      setHeard('');
      setShowConfirm(false);
      const newLang = getLang(detected);
      speakHindi(newLang.ui.welcome, {
        voice: newLang.pollyVoice,
        language: newLang.pollyLanguage,
      });
      return;
    }
    if (phase === 'profile') {
      const updated = { ...profileAnswers, [question.id]: heard };

      // If this is the name question, try to extract name from natural greeting
      if (question.id === 'name') {
        const extractedName = extractName(heard);
        if (extractedName) {
          updated.name = extractedName;
        }
      }

      setProfileAnswers(updated);
      if (currentQ + 1 >= lang.questions.profile.length) {
        setPhase('farm');
        setCurrentQ(0);
        setHeard('');
        setShowConfirm(false);
        setCurrentFarm({});
      } else {
        setCurrentQ(currentQ + 1);
        setHeard('');
        setShowConfirm(false);
      }
    } else {
      const updated = { ...currentFarm, [question.id]: heard };
      setCurrentFarm(updated);
      if (currentQ + 1 >= lang.questions.farm.length) {
        setAllFarms([...allFarms, updated]);
        setShowConfirm(false);
        setHeard('');
        setShowAddFarm(true);
      } else {
        setCurrentQ(currentQ + 1);
        setHeard('');
        setShowConfirm(false);
      }
    }
  };

  const addAnotherFarm = () => {
    setShowAddFarm(false);
    setCurrentQ(0);
    setCurrentFarm({});
    setHeard('');
    setFarmCount(farmCount + 1);
  };

  const finishOnboarding = async () => {
    // Save phone to localStorage for data loading
    if (profileAnswers.phone) {
      localStorage.setItem('kalpa_phone', profileAnswers.phone);
    }

    await saveFarmer({ ...profileAnswers, language: langKey });
    for (let i = 0; i < allFarms.length; i++) {
      await saveFarm(profileAnswers.phone, allFarms[i], i + 1);
    }
    setFarmerData({ ...profileAnswers, language: langKey, farms: allFarms });
    navigate('home');
  };

  const retryQuestion = () => {
    setHeard('');
    setShowConfirm(false);
    setListening(false);
    setSpeechError('');
  };

  // Go to previous question
  const goBack = () => {
    if (phase === 'profile' && currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setHeard(profileAnswers[questions[currentQ - 1]?.id] || '');
    } else if (phase === 'farm' && currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setHeard(currentFarm[questions[currentQ - 1]?.id] || '');
    }
    setSpeechError('');
  };

  const selectLanguage = (key) => {
    setLangKey(key);
    setPhase('profile');
    setCurrentQ(0);
  };

  if (phase === 'language') {
    return (
      <div style={styles.container}>
        <div style={styles.headerSection}>
          <div style={styles.logoContainer}>
            <img src={logo} alt="Kalpa Logo" style={styles.logoImage} />
          </div>
          <h1 style={styles.title}>KALPA</h1>
          <p style={styles.tagline}>{lang.ui.tagline}</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.questionTitle}>{lang.ui.selectLanguage}</h2>

          <div style={styles.langGrid}>
            {Object.entries(LANGUAGES).map(([key, l]) => (
              <button
                key={key}
                style={{
                  ...styles.langBtn,
                  background: langKey === key ? '#2E7D32' : '#FFFFFF',
                  borderColor: langKey === key ? '#2E7D32' : '#E0E0E0',
                }}
                onClick={() => selectLanguage(key)}
              >
                <span
                  style={{
                    ...styles.langName,
                    color: langKey === key ? '#FFFFFF' : '#333333',
                  }}
                >
                  {l.name}
                </span>
              </button>
            ))}
          </div>

          <div style={styles.voiceSection}>
            <p style={styles.voiceLabel}>{lang.ui.voiceTell}</p>
            <button
              style={{
                ...styles.micBtn,
                backgroundColor: listening ? '#D32F2F' : '#2E7D32',
              }}
              onClick={listening ? stopListeningHandler : startListeningHandler}
            >
              {listening ? lang.ui.stop : lang.ui.speak}
            </button>
            {listening && (
              <p style={styles.listeningText}>{lang.ui.listening}</p>
            )}
            {heard && !listening && <p style={styles.hearText}>{heard}</p>}
            {speechError && <p style={styles.errorText}>{speechError}</p>}
          </div>

          {showConfirm && (
            <div style={styles.confirmSection}>
              <input
                style={styles.input}
                value={heard}
                onChange={(e) => setHeard(e.target.value)}
                placeholder="Type or confirm..."
              />
              <div style={styles.btnRow}>
                <button style={styles.btnRetry} onClick={retryQuestion}>
                  {lang.ui.retry}
                </button>
                <button style={styles.btnConfirm} onClick={confirmAnswer}>
                  {lang.ui.confirm}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (showAddFarm) {
    return (
      <div style={styles.container}>
        {/* Logo in Done Circle */}
        <div style={styles.successIcon}>
          <img src={logo} alt="Kalpa Logo" style={styles.logoDoneImage} />
        </div>
        <h2 style={styles.successTitle}>{lang.ui.farmAdded}</h2>
        <p style={styles.successSubtitle}>
          {allFarms.length} {lang.ui.farmsAdded}
        </p>

        <div style={styles.farmsList}>
          {allFarms.map((farm, i) => (
            <div key={i} style={styles.farmItem}>
              Farm {i + 1}: {farm.farmName} - {farm.farmSize}
            </div>
          ))}
        </div>

        <div style={styles.card}>
          <p style={styles.questionTitle}>{lang.ui.addMoreFarm}</p>
          <div style={styles.btnRow}>
            <button style={styles.btnConfirm} onClick={addAnotherFarm}>
              {lang.ui.yesMoreFarm}
            </button>
            <button style={styles.btnSecondary} onClick={finishOnboarding}>
              {lang.ui.noMoreFarm}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Back Arrow - Full Left */}
      {(phase === 'profile' || phase === 'farm') && currentQ > 0 && (
        <span style={styles.backArrow} onClick={goBack}>
          ←
        </span>
      )}
      <div style={styles.headerSection}>
        <h1 style={styles.screenTitle}>
          {phase === 'profile' ? lang.ui.createProfile : lang.ui.farmInfo}
        </h1>
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${progress}%`,
              }}
            />
          </div>
          <p style={styles.progressText}>
            {currentQ + 1} / {totalQ}
          </p>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.questionRow}>
          <p style={styles.questionText}>{question.text}</p>
          <button style={styles.speakBtn} onClick={speakCurrentQuestion}>
            {lang.ui.listen}
          </button>
        </div>

        {/* Always show both typing and voice options */}
        <div style={styles.inputRow}>
          <input
            style={styles.answerInput}
            value={heard}
            onChange={(e) => setHeard(e.target.value)}
            placeholder="Type your answer here..."
          />
          <button
            style={{
              ...styles.micBtnSmall,
              backgroundColor: listening ? '#D32F2F' : '#2E7D32',
            }}
            onClick={listening ? stopListeningHandler : startListeningHandler}
          >
            {listening ? '⏹' : '🎤'}
          </button>
        </div>

        {listening && <p style={styles.listeningText}>{lang.ui.listening}</p>}
        {heard && !listening && <p style={styles.hearText}>{heard}</p>}
        {speechError && <p style={styles.errorText}>{speechError}</p>}

        {/* Confirm button - always visible when there's input */}
        {heard && (
          <div style={styles.btnRow}>
            <button style={styles.btnRetry} onClick={retryQuestion}>
              {lang.ui.retry}
            </button>
            <button style={styles.btnConfirm} onClick={confirmAnswer}>
              {lang.ui.confirm}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '24px 16px',
    backgroundColor: '#F5F5F5',
    minHeight: '100vh',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  headerSection: {
    textAlign: 'center',
    marginBottom: '24px',
    width: '100%',
    position: 'relative',
  },
  backArrow: {
    position: 'absolute',
    left: '-8px',
    top: '0px',
    fontSize: '28px',
    cursor: 'pointer',
    color: '#2E7D32',
    padding: '8px',
    zIndex: 10,
  },
  logoContainer: {
    width: '72px',
    height: '72px',
    backgroundColor: '#2E7D32',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
    boxShadow: '0 4px 15px rgba(46, 125, 50, 0.3)',
  },
  logoContainerLeft: {
    position: 'absolute',
    left: '-8px',
    top: '40px',
    width: '48px',
    height: '48px',
    backgroundColor: '#2E7D32',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    boxShadow: '0 2px 8px rgba(46, 125, 50, 0.3)',
  },
  logoImage: {
    width: '56px',
    height: '56px',
    objectFit: 'contain',
    borderRadius: '10px',
    backgroundColor: 'white',
    padding: '3px',
  },
  logoDoneImage: {
    width: '40px',
    height: '40px',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#2E7D32',
    margin: 0,
  },
  tagline: {
    fontSize: '14px',
    color: '#666',
    margin: '4px 0 0 0',
  },
  screenTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 16px 0',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  questionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 20px 0',
    textAlign: 'center',
  },
  langGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '24px',
  },
  langBtn: {
    padding: '16px',
    borderRadius: '8px',
    border: '2px solid',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  langName: {
    fontWeight: '600',
  },
  voiceSection: {
    textAlign: 'center',
    marginTop: '16px',
  },
  inputRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
  },
  answerInput: {
    flex: 1,
    padding: '14px',
    borderRadius: '8px',
    border: '2px solid #2E7D32',
    fontSize: '16px',
    outline: 'none',
  },
  micBtnSmall: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    border: 'none',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
  },
  voiceLabel: {
    fontSize: '14px',
    color: '#666',
    margin: '0 0 12px 0',
  },
  micBtn: {
    padding: '16px 48px',
    borderRadius: '8px',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  listeningText: {
    color: '#D32F2F',
    fontSize: '14px',
    fontWeight: '500',
    marginTop: '12px',
  },
  hearText: {
    color: '#2E7D32',
    fontSize: '14px',
    fontWeight: '500',
    marginTop: '12px',
    padding: '8px',
    backgroundColor: '#E8F5E9',
    borderRadius: '4px',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: '13px',
    marginTop: '12px',
    padding: '8px',
    backgroundColor: '#FFEBEE',
    borderRadius: '4px',
  },
  confirmSection: {
    marginTop: '20px',
  },
  input: {
    width: '100%',
    padding: '14px',
    borderRadius: '8px',
    border: '2px solid #E0E0E0',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  btnRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '12px',
  },
  btnRetry: {
    flex: 1,
    padding: '14px',
    borderRadius: '8px',
    border: '2px solid #2E7D32',
    backgroundColor: 'white',
    color: '#2E7D32',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  btnConfirm: {
    flex: 1,
    padding: '14px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#2E7D32',
    color: 'white',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  btnSecondary: {
    flex: 1,
    padding: '14px',
    borderRadius: '8px',
    border: '2px solid #666',
    backgroundColor: 'white',
    color: '#666',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  progressContainer: {
    width: '100%',
    marginBottom: '8px',
  },
  progressBar: {
    width: '100%',
    height: '6px',
    backgroundColor: '#E0E0E0',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2E7D32',
    borderRadius: '3px',
    transition: 'width 0.3s ease',
  },
  progressText: {
    fontSize: '12px',
    color: '#666',
    textAlign: 'right',
    margin: '4px 0 0 0',
  },
  questionRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  questionText: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
    flex: 1,
  },
  speakBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid #2E7D32',
    backgroundColor: 'white',
    color: '#2E7D32',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    marginLeft: '12px',
  },
  successIcon: {
    width: '64px',
    height: '64px',
    backgroundColor: '#2E7D32',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  successTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  successSubtitle: {
    fontSize: '14px',
    color: '#666',
    margin: '4px 0 24px 0',
  },
  farmsList: {
    width: '100%',
    maxWidth: '400px',
    marginBottom: '16px',
  },
  farmItem: {
    backgroundColor: 'white',
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#333',
  },
};

export default OnboardingScreen;
