(function () {
  const map = window.SoundPostAudioMap || {};
  let enabled = true;
  let currentAudio = null;
  let currentText = "";
  let currentSlow = false;
  let audioContext = null;
  let listeners = new Set();

  function emit(state) {
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (_) {}
    });
  }

  function getAudioContext() {
    if (!audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (Context) audioContext = new Context();
    }
    if (audioContext && audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  }

  function tone(frequency, start, duration, options = {}) {
    const context = getAudioContext();
    if (!context || !enabled) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = options.type || "sine";
    oscillator.frequency.setValueAtTime(frequency, context.currentTime + start);
    if (options.endFrequency) {
      oscillator.frequency.exponentialRampToValueAtTime(
        options.endFrequency,
        context.currentTime + start + duration
      );
    }
    const volume = options.volume ?? 0.08;
    gain.gain.setValueAtTime(0.0001, context.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(context.currentTime + start);
    oscillator.stop(context.currentTime + start + duration + 0.03);
  }

  function playSfx(name) {
    if (!enabled) return;
    if (name === "tap") {
      tone(520, 0, 0.07, { type: "triangle", volume: 0.045, endFrequency: 620 });
    } else if (name === "select") {
      tone(420, 0, 0.08, { type: "sine", volume: 0.055, endFrequency: 520 });
    } else if (name === "correct") {
      [523, 659, 784].forEach((freq, index) =>
        tone(freq, index * 0.085, 0.24, { type: "sine", volume: 0.065 })
      );
    } else if (name === "wrong") {
      tone(310, 0, 0.16, { type: "sine", volume: 0.05, endFrequency: 260 });
      tone(250, 0.13, 0.18, { type: "sine", volume: 0.045, endFrequency: 220 });
    } else if (name === "stamp") {
      tone(150, 0, 0.16, { type: "triangle", volume: 0.11, endFrequency: 90 });
      tone(760, 0.04, 0.12, { type: "sine", volume: 0.04 });
    } else if (name === "train") {
      tone(330, 0, 0.15, { type: "sawtooth", volume: 0.035, endFrequency: 440 });
      tone(440, 0.13, 0.16, { type: "sawtooth", volume: 0.03, endFrequency: 550 });
      tone(660, 0.28, 0.24, { type: "sine", volume: 0.055 });
    } else if (name === "bloom") {
      [392, 523, 659, 784, 1047].forEach((freq, index) =>
        tone(freq, index * 0.09, 0.42, { type: "sine", volume: 0.05 })
      );
    } else if (name === "record") {
      tone(620, 0, 0.11, { type: "square", volume: 0.035 });
      tone(760, 0.14, 0.11, { type: "square", volume: 0.035 });
    }
  }

  function stop() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    currentText = "";
    currentSlow = false;
    emit({ playing: false, text: "", slow: false });
  }

  function fallbackSpeak(text, slow) {
    if (!("speechSynthesis" in window)) {
      emit({ playing: false, text: "", slow: false, unavailable: true });
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = slow ? 0.68 : 0.9;
    utterance.pitch = 1.04;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((voice) => /Samantha|Google US English|Microsoft Aria|Microsoft Jenny/i.test(voice.name)) ||
      voices.find((voice) => /^en-US/i.test(voice.lang)) ||
      voices.find((voice) => /^en/i.test(voice.lang));
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => emit({ playing: true, text, slow });
    utterance.onend = () => {
      currentText = "";
      currentSlow = false;
      emit({ playing: false, text: "", slow: false });
    };
    utterance.onerror = () => {
      currentText = "";
      currentSlow = false;
      emit({ playing: false, text: "", slow: false, unavailable: true });
    };
    currentText = text;
    currentSlow = slow;
    window.speechSynthesis.speak(utterance);
  }

  function playText(text, options = {}) {
    if (!text || !enabled) return false;
    const slow = Boolean(options.slow);
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const file = map[text];
    if (!file) {
      fallbackSpeak(text, slow);
      return true;
    }

    const audio = new Audio(`assets/audio/${file}`);
    audio.preload = "auto";
    audio.playbackRate = slow ? 0.76 : 1;
    audio.preservesPitch = true;
    audio.webkitPreservesPitch = true;
    currentAudio = audio;
    currentText = text;
    currentSlow = slow;
    emit({ playing: true, text, slow });

    const finish = () => {
      if (currentAudio === audio) currentAudio = null;
      if (currentText === text) {
        currentText = "";
        currentSlow = false;
        emit({ playing: false, text: "", slow: false });
      }
    };
    audio.addEventListener("ended", finish, { once: true });
    audio.addEventListener("error", () => {
      if (currentAudio === audio) currentAudio = null;
      fallbackSpeak(text, slow);
    }, { once: true });

    const promise = audio.play();
    if (promise && promise.catch) {
      promise.catch(() => {
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeak(text, slow);
      });
    }
    return true;
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    if (!enabled) stop();
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getState() {
    return { playing: Boolean(currentText), text: currentText, slow: currentSlow, enabled };
  }

  window.SoundPostAudio = {
    playText,
    playSfx,
    stop,
    setEnabled,
    subscribe,
    getState
  };
})();
