import { PollyClient, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';

// Map app language codes to Polly language codes
const pollyLanguageMap = {
  hi: 'hi-IN',
  kn: 'hi-IN', // Kannada not directly supported, use Hindi voice
  mr: 'hi-IN', // Marathi not directly supported, use Hindi voice
  te: 'hi-IN', // Telugu not directly supported, use Hindi voice
  en: 'en-US',
};

const client = new PollyClient({
  region: 'ap-south-1',
  credentials: {
    accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY,
    secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY,
  },
});

window.__kalpa_audio_queue = window.__kalpa_audio_queue || [];
window.__kalpa_audio_playing = window.__kalpa_audio_playing || false;

document.addEventListener(
  'click',
  () => {
    window.__kalpa_user_interacted = true;
  },
  { once: false },
);

async function processKalpaQueue() {
  if (window.__kalpa_audio_playing) return;
  window.__kalpa_audio_playing = true;

  while (window.__kalpa_audio_queue && window.__kalpa_audio_queue.length > 0) {
    const item = window.__kalpa_audio_queue[0];
    const audio = item.audio;
    audio.preload = 'auto';

    try {
      await audio.play();
      await new Promise((resolve) => {
        audio.addEventListener('ended', resolve, { once: true });
      });
      if (item.resolve) item.resolve(true);
    } catch (err) {
      console.warn('Audio blocked, waiting for click:', err);
      window.__kalpa_audio_playing = false;
      await new Promise((resolve) => {
        document.addEventListener('click', resolve, { once: true });
      });
      continue;
    }

    try {
      URL.revokeObjectURL(item.url);
    } catch (e) {}
    window.__kalpa_audio_queue.shift();
  }

  window.__kalpa_audio_playing = false;
}

export const speakHindi = async (text, options = {}) => {
  if (!text) return false;
  const { voice = 'Aditi', language = 'hi-IN', wait = false } = options;

  try {
    const command = new SynthesizeSpeechCommand({
      Text: text,
      OutputFormat: 'mp3',
      VoiceId: voice,
      LanguageCode: language,
    });

    const response = await client.send(command);
    const chunks = [];
    const reader = response.AudioStream.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
    }

    const audioBlob = new Blob(chunks, { type: 'audio/mp3' });
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);

    return new Promise((resolve) => {
      window.__kalpa_audio_queue.push({ audio, url: audioUrl, resolve });
      processKalpaQueue();
      if (!wait) resolve(true);
    });
  } catch (error) {
    console.error('❌ Polly error:', error);
    return false;
  }
};

// Smart speak - speaks the text as-is (in the selected language)
// Note: The text should already be in the correct language from kalpaService
export const smartSpeak = async (text, langKey = 'hi') => {
  try {
    // Get the Polly language code for this language
    const pollyLanguage = pollyLanguageMap[langKey] || 'hi-IN';

    // Speak the text directly (it's already in the correct language)
    return speakHindi(text, {
      voice: 'Aditi',
      language: pollyLanguage,
    });
  } catch (e) {
    console.error('smartSpeak error:', e);
    // Fallback: try to speak original text
    return speakHindi(text, { voice: 'Aditi', language: 'hi-IN' });
  }
};

export const stopSpeaking = () => {
  window.__kalpa_audio_queue = [];
  window.__kalpa_audio_playing = false;
};

export const speakAndWait = async (text, options = {}) => {
  return speakHindi(text, { ...options, wait: true });
};
