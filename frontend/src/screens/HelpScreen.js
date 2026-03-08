import React, { useState, useEffect, useRef } from 'react';
import { getLang } from '../languages';
import { speakHindi } from '../services/pollyService';
import logo from '../image/logo1.png';

function HelpScreen({ navigate, farmerData, langKey }) {
  const lang = getLang(langKey);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages([
      {
        id: 1,
        type: 'system',
        text:
          lang.ui.helpDescription ||
          'Send us your questions and we will get back to you.',
        time: new Date(),
      },
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isSending) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputText.trim(),
      time: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsSending(true);

    setTimeout(() => {
      const confirmationMessage = {
        id: Date.now() + 1,
        type: 'system',
        text:
          lang.ui.messageSent ||
          'Message sent! We will contact you at pranalipatil202121@gmail.com',
        time: new Date(),
      };
      setMessages((prev) => [...prev, confirmationMessage]);
      setIsSending(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const speakMessage = (text) => {
    speakHindi(text, {
      voice: lang.pollyVoice,
      language: lang.pollyLanguage,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('profile')}>
          ←
        </button>
        <div style={styles.headerContent}>
          <img src={logo} alt="Kalpa Logo" style={styles.avatarLogo} />
          <div style={styles.headerText}>
            <div style={styles.headerTitle}>{lang.ui.helpTitle}</div>
            <div style={styles.headerSubtitle}>{lang.ui.contactEmail}</div>
          </div>
        </div>
        <button
          style={styles.speakBtn}
          onClick={() => speakMessage(lang.ui.helpDescription)}
        >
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
            {msg.type === 'system' && <div style={styles.systemAvatar}>💬</div>}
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
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          placeholder={lang.ui.askQuestion || 'Ask your question...'}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isSending}
        />
        <button
          style={{
            ...styles.sendBtn,
            background: isSending ? '#ccc' : '#4CAF50',
          }}
          onClick={handleSend}
          disabled={isSending || !inputText.trim()}
        >
          {isSending ? '...' : '➤'}
        </button>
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
    flex: 1,
  },
  headerText: {
    display: 'flex',
    flexDirection: 'column',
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
    fontSize: 11,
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
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  messageWrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 8,
  },
  systemAvatar: {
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
    maxWidth: '80%',
    padding: '12px 16px',
    fontSize: 15,
    lineHeight: 1.4,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  inputContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    background: '#ffffff',
    borderTop: '1px solid #e0e0e0',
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
    color: 'white',
    fontSize: 20,
    cursor: 'pointer',
  },
};

export default HelpScreen;
