(() => {
  const talkButton = document.querySelector('#talkButton');
  const buttonLabel = document.querySelector('#buttonLabel');
  const statusMessage = document.querySelector('#statusMessage');
  const systemStatus = document.querySelector('#systemStatus');
  const transcript = document.querySelector('#transcript');
  const actionLink = document.querySelector('#actionLink');
  const orbStage = document.querySelector('#orbStage');
  const orbCaption = document.querySelector('#orbCaption');

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;
  let selectedLanguage = 'en-IN';

  function setStatus(message, state = 'ready') {
    statusMessage.textContent = message;
    systemStatus.textContent = state === 'listening' ? 'LISTENING' : state === 'error' ? 'CHECK MICROPHONE' : 'SYSTEM READY';
    orbCaption.textContent = state === 'listening' ? 'I\'M LISTENING' : 'READY WHEN YOU ARE';
    orbStage.classList.toggle('is-listening', state === 'listening');
  }

  function speak(message) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = selectedLanguage;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  }

  function showAction(label, url) {
    actionLink.href = url;
    actionLink.textContent = `${label} ↗`;
    actionLink.hidden = false;
  }

  function hideAction() {
    actionLink.hidden = true;
    actionLink.removeAttribute('href');
  }

  function searchWeb(query) {
    const cleaned = query.trim();
    if (!cleaned) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(cleaned)}`;
    showAction(`Search Google for “${cleaned}”`, url);
    speak(`Here is a search link for ${cleaned}. Tap the link to open it.`);
    setStatus('Your search is ready. Tap the link below to open it.');
  }

  function handleCommand(rawMessage) {
    const message = rawMessage.toLowerCase().trim();
    transcript.textContent = rawMessage;
    hideAction();

    if (!message) return;

    if (/\b(hello|hi|hey)\b/.test(message)) {
      speak('Hello! I am Calorine. How can I help you?');
      setStatus('Hello! What would you like to do?');
    } else if (message.includes('who are you') || message.includes('your name')) {
      speak('I am Calorine, your browser-based virtual assistant.');
      setStatus('I am Calorine, your virtual assistant.');
    } else if (message.includes('time')) {
      const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date());
      transcript.textContent = `The current time is ${time}.`;
      speak(`The time is ${time}`);
      setStatus('Here is the current time.');
    } else if (message.includes('date') || message.includes('day is it')) {
      const date = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
      transcript.textContent = `Today is ${date}.`;
      speak(`Today is ${date}`);
      setStatus('Here is today’s date.');
    } else {
      const sites = [
        { names: ['youtube'], label: 'Open YouTube', url: 'https://www.youtube.com/' },
        { names: ['google'], label: 'Open Google', url: 'https://www.google.com/' },
        { names: ['facebook'], label: 'Open Facebook', url: 'https://www.facebook.com/' },
        { names: ['instagram'], label: 'Open Instagram', url: 'https://www.instagram.com/' },
        { names: ['whatsapp'], label: 'Open WhatsApp Web', url: 'https://web.whatsapp.com/' },
        { names: ['github'], label: 'Open GitHub', url: 'https://github.com/' },
        { names: ['linkedin'], label: 'Open LinkedIn', url: 'https://www.linkedin.com/' }
      ];
      const site = sites.find(item => item.names.some(name => message.includes(name)));
      if (site && /\b(open|launch|go to)\b/.test(message)) {
        showAction(site.label, site.url);
        speak(`${site.label}. Tap the link below to continue.`);
        setStatus(`${site.label} is ready. Tap the link below to open it.`);
      } else {
        const query = message.replace(/^(please\s+)?(search for|search|google|look up)\s+/i, '').trim();
        searchWeb(query || message);
      }
    }
  }

  function stopListening() {
    if (recognition && isListening) recognition.stop();
  }

  if (!SpeechRecognition) {
    talkButton.disabled = true;
    buttonLabel.textContent = 'Voice input unavailable';
    setStatus('Speech recognition is not supported in this browser. Try the latest Google Chrome or Microsoft Edge over HTTPS.', 'error');
  } else {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.lang = selectedLanguage;

    recognition.onstart = () => {
      isListening = true;
      talkButton.disabled = false;
      buttonLabel.textContent = 'Listening…';
      setStatus('Listening. Speak now.', 'listening');
    };

    recognition.onresult = event => {
      const spokenText = event.results[event.resultIndex][0].transcript;
      handleCommand(spokenText);
    };

    recognition.onerror = event => {
      const messages = {
        'not-allowed': 'Microphone permission was blocked. Allow microphone access in your browser settings.',
        'audio-capture': 'No microphone was detected. Check your microphone connection.',
        'no-speech': 'I did not hear anything. Please try again.',
        'network': 'Speech recognition needs a working internet connection in this browser.',
        'service-not-allowed': 'The browser blocked speech recognition. Try Chrome or Edge over HTTPS.'
      };
      setStatus(messages[event.error] || `Voice input error: ${event.error}. Please try again.`, 'error');
    };

    recognition.onend = () => {
      isListening = false;
      buttonLabel.textContent = 'Start talking';
      talkButton.disabled = false;
      setStatus(statusMessage.textContent, 'ready');
    };

    talkButton.addEventListener('click', () => {
      if (isListening) {
        stopListening();
        return;
      }
      hideAction();
      try {
        recognition.lang = selectedLanguage;
        recognition.start();
      } catch (error) {
        setStatus('The microphone is already starting. Please wait a moment and try again.', 'error');
      }
    });
  }

  document.querySelectorAll('[data-command]').forEach(button => {
    button.addEventListener('click', () => handleCommand(button.dataset.command));
  });
})();
