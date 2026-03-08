// Speech Recognition - Optimized for voice input

export const isSpeechSupported = () => {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
};

export const checkSpeechService = () => ({ supported: isSpeechSupported() });

// Start speech recognition - continuous mode
export const startListening = (langKey = 'hi', onResult, onError, onEnd) => {
  console.log('Speech: Starting...');

  if (!isSpeechSupported()) {
    onError?.('Use Chrome browser');
    return null;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  // Use English as it has better recognition
  recognition.lang = 'en-US';
  recognition.continuous = true; // Keep listening
  recognition.interimResults = true;

  let finalTranscript = '';
  let restartCount = 0;

  recognition.onresult = (event) => {
    console.log('Speech: Got result');
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) {
        finalTranscript += ' ' + result[0].transcript;
        console.log('Speech: Final =', finalTranscript);
        onResult?.(finalTranscript.trim(), true);
        recognition.stop();
        return;
      } else {
        // Show interim results
        const interim = result[0].transcript;
        console.log('Speech: Interim =', interim);
        onResult?.(interim, false);
      }
    }
  };

  recognition.onerror = (event) => {
    console.log('Speech: Error =', event.error);

    if (event.error === 'no-speech') {
      // Just restart - don't report error
      if (restartCount < 2) {
        restartCount++;
        console.log('Speech: Restarting...');
        try {
          recognition.start();
        } catch (e) {}
        return;
      }
    }

    let msg = 'Error';
    if (event.error === 'audio-capture') msg = 'No mic';
    if (event.error === 'not-allowed') msg = 'Blocked';
    if (event.error === 'network') msg = 'No internet';

    onError?.(msg);
  };

  recognition.onend = () => {
    console.log('Speech: Ended');
    onEnd?.();
  };

  try {
    recognition.start();
    console.log('Speech: Started');
  } catch (e) {
    console.log('Speech: Failed to start', e);
    onError?.('Cannot start');
  }

  return recognition;
};

export const stopListening = (recognition) => {
  if (recognition) {
    try {
      recognition.stop();
    } catch (e) {}
  }
};
