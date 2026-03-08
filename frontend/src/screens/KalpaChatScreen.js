import React, { useState, useEffect, useRef } from 'react';
import { getLang } from '../languages';
import { speakHindi } from '../services/pollyService';
import { askKALPA } from '../services/kalpaService';
import {
  isSpeechSupported,
  startListening,
  stopListening,
} from '../services/speechService';
import logo from '../image/logo1.png';

function KalpaChatScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const messagesEndRef = useRef(null);

  // Map full language names to short codes for speech recognition
  const langCodeMap = {
    english: 'en',
    hindi: 'hi',
    kannada: 'kn',
    marathi: 'mr',
    telugu: 'te',
  };

  // Initial greeting
  useEffect(() => {
    const initialGreeting = () => {
      setMessages([
        {
          id: 1,
          type: 'kalpa',
          text:
            lang.ui.kalpaWelcome ||
            'Namaste! I am KALPA, your farming partner. You can ask me about farming, weather, market prices.',
          time: new Date(),
        },
      ]);
      // Speak greeting
      speakHindi(
        lang.ui.kalpaWelcome || 'Namaste! I am KALPA, your farming partner.',
        { voice: lang.pollyVoice, language: lang.pollyLanguage },
      );
    };
    setTimeout(initialGreeting, 500);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text = inputText) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text.trim(),
      time: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await askKALPA(text, farmerData, langKey);

      const kalpaMessage = {
        id: Date.now() + 1,
        type: 'kalpa',
        text: response.answer,
        intent: response.intent,
        time: new Date(),
      };

      setMessages((prev) => [...prev, kalpaMessage]);
      speakHindi(response.answer, {
        voice: lang.pollyVoice,
        language: lang.pollyLanguage,
      });
    } catch (error) {
      console.error('KALPA error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'kalpa',
        text: 'Sorry, something went wrong. Please try again.',
        time: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setIsTyping(false);
  };

  const startVoiceInput = async () => {
    if (!isSpeechSupported()) {
      alert('Voice input not supported. Please use Chrome browser.');
      return;
    }

    // Try to get microphone permission first
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
    } catch (permError) {
      alert('Microphone not allowed. Please allow microphone access in browser.');
      return;
    }

    setIsListening(true);
    setInputText('Listening...');
    const speechLang = langCodeMap[langKey] || 'hi';

    const rec = startListening(
      speechLang,
      (transcript, isFinal) => {
        if (transcript && transcript !== 'Listening...') {
          setInputText(transcript);
        }
        if (isFinal && transcript && transcript.trim().length > 0) {
          handleSend(transcript);
          if (rec) stopListening(rec);
          setIsListening(false);
        }
      },
      (error) => {
        console.log('Speech error:', error);
        setInputText('');
        setIsListening(false);
      },
      () => {
        setIsListening(false);
        if (inputText && inputText !== 'Listening...') {
          handleSend(inputText);
        }
      },
    );

    setRecognition(rec);
  };

  const stopVoiceInput = () => {
    if (recognition) {
      stopListening(recognition);
      setRecognition(null);
    }
    setIsListening(false);
    setInputText('');
  };

  const speakLastMessage = () => {
    const lastKalpaMsg = messages.filter((m) => m.type === 'kalpa').pop();
    if (lastKalpaMsg) {
      speakHindi(lastKalpaMsg.text, {
        voice: lang.pollyVoice,
        language: lang.pollyLanguage,
      });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('home')}>
          ←
        </button>
        <div style={styles.headerContent}>
          <img src={logo} alt="Kalpa Logo" style={styles.avatarLogo} />
          <div>
            <div style={styles.headerTitle}>KALPA</div>
            <div style={styles.headerSubtitle}>
              {lang.ui.kalpaTagline || 'Your Farming Partner'}
            </div>
          </div>
        </div>
        <button style={styles.speakBtn} onClick={speakLastMessage}>
          🔊
        </button>
      </div>

      <div style={styles.messagesContainer}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              ...styles.messageWrapper,
              justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            {msg.type === 'kalpa' && <div style={styles.kalpaAvatar}>🌱</div>}
            <div
              style={{
                ...styles.messageBubble,
                background: msg.type === 'user' ? '#4CAF50' : 'white',
                color: msg.type === 'user' ? 'white' : '#1a1a1a',
                borderRadius:
                  msg.type === 'user'
                    ? '20px 20px 4px 20px'
                    : '20px 20px 20px 4px',
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={styles.messageWrapper}>
            <div style={styles.kalpaAvatar}>🌱</div>
            <div style={styles.typingIndicator}>
              <span style={styles.typingDot}>.</span>
              <span style={styles.typingDot}>.</span>
              <span style={styles.typingDot}>.</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div style={styles.quickActions}>
        {[
          lang.ui.todayWeather || "Today's Weather",
          lang.ui.mandiPrice || 'Market Price',
          lang.ui.sinchai || 'Irrigation',
        ].map((action, i) => (
          <button
            key={i}
            style={styles.quickBtn}
            onClick={() => handleSend(action)}
          >
            {action}
          </button>
        ))}
      </div>

      <div style={styles.inputContainer}>
        <div style={styles.inputButtonWrapper}>
          <button
            style={{
              ...styles.micBtn,
              background: isListening ? '#e53935' : '#4CAF50',
            }}
            onClick={isListening ? stopVoiceInput : startVoiceInput}
          >
            {isListening ? '⏹' : '🎤'}
          </button>
          <span style={styles.inputLabel}>
            {isListening ? 'Stop' : 'Speak'}
          </span>
        </div>

        <input
          style={styles.input}
          placeholder={lang.ui.askMe || 'Ask Me...'}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />

        <div style={styles.inputButtonWrapper}>
          <button
            style={styles.sendBtn}
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
          >
            ➤
          </button>
          <span style={styles.inputLabel}>Send</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: '#f0faf0',
    height: '100dvh',
    maxHeight: '100dvh',
    overflow: 'hidden',
    position: 'relative',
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
  speakBtn: {
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    borderRadius: '50%',
    width: 40,
    height: 40,
    fontSize: 18,
    cursor: 'pointer',
  },
  messagesContainer: {
    flex: 1,
    overflow: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  messageWrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 8,
  },
  kalpaAvatar: {
    width: 32,
    height: 32,
    background: '#e8f5e9',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: '12px 16px',
    fontSize: 15,
    lineHeight: 1.4,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  typingIndicator: {
    background: 'white',
    padding: '12px 20px',
    borderRadius: '20px',
    display: 'flex',
    gap: 4,
  },
  typingDot: {
    fontSize: 20,
    color: '#4CAF50',
  },
  quickActions: {
    display: 'flex',
    gap: 8,
    padding: '8px 16px',
    overflowX: 'auto',
  },
  quickBtn: {
    background: 'white',
    border: '1px solid #4CAF50',
    borderRadius: 20,
    padding: '8px 16px',
    fontSize: 13,
    color: '#2E7D32',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  inputContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '12px 16px',
    background: '#ffffff',
    borderTop: '1px solid #e0e0e0',
  },
  inputButtonWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  inputLabel: {
    fontSize: 10,
    color: '#888',
  },
  micBtn: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    border: 'none',
    fontSize: 22,
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: 24,
    border: '2px solid #e0e0e0',
    fontSize: 15,
    outline: 'none',
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    border: 'none',
    background: '#4CAF50',
    color: 'white',
    fontSize: 20,
    cursor: 'pointer',
  },
};

export default KalpaChatScreen;
