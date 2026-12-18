(function () {
  const map = window.SoundPostAudioMap || {};
  const lineMap = map.lines || {};
  const ambienceMap = map.ambience || {};
  const voiceCast = map.voiceCast || {};
  const assetVersion = map.version || 1;

  function audioUrl(file) {
    return `assets/audio/${file}?v=${assetVersion}`;
  }

  let enabled = true;
  let ambienceEnabled = true;
  let token = 0;
  let currentAudio = null;
  let currentUtterance = null;
  let dialogue = null;
  let single = null;
  let ambienceAudio = null;
  let ambienceName = "";
  let ambienceFadeTimer = null;
  let audioContext = null;
  const listeners = new Set();

  function emit(extra = {}) {
    const base = getState();
    const next = Object.assign({}, base, extra);
    listeners.forEach((fn) => {
      try {
        fn(next);
      } catch (_) {}
    });
    return next;
  }

  function getAudioContext() {
    if (!audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (Context) audioContext = new Context();
    }
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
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
    const volume = options.volume ?? 0.065;
    gain.gain.setValueAtTime(0.0001, context.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(context.currentTime + start);
    oscillator.stop(context.currentTime + start + duration + 0.04);
  }

  function playSfx(name) {
    if (!enabled) return;
    if (name === "tap") {
      tone(520, 0, 0.07, { type: "triangle", volume: 0.04, endFrequency: 620 });
    } else if (name === "select") {
      tone(420, 0, 0.08, { type: "sine", volume: 0.048, endFrequency: 520 });
    } else if (name === "correct") {
      [523.25, 659.25, 783.99].forEach((freq, index) =>
        tone(freq, index * 0.085, 0.25, { type: "sine", volume: 0.058 })
      );
    } else if (name === "wrong") {
      tone(310, 0, 0.16, { type: "sine", volume: 0.044, endFrequency: 260 });
      tone(250, 0.13, 0.18, { type: "sine", volume: 0.038, endFrequency: 220 });
    } else if (name === "stamp") {
      tone(150, 0, 0.16, { type: "triangle", volume: 0.09, endFrequency: 90 });
      tone(760, 0.04, 0.12, { type: "sine", volume: 0.038 });
    } else if (name === "bloom") {
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((freq, index) =>
        tone(freq, index * 0.085, 0.42, { type: "sine", volume: 0.048 })
      );
    } else if (name === "record") {
      tone(620, 0, 0.1, { type: "square", volume: 0.03 });
      tone(760, 0.13, 0.1, { type: "square", volume: 0.03 });
    } else if (name === "page") {
      tone(330, 0, 0.08, { type: "triangle", volume: 0.035, endFrequency: 410 });
    }
  }

  function resolveFile(text, voice) {
    if (!text) return "";
    const key = `${voice || "narrator"}|${text}`;
    return lineMap[key] || "";
  }

  function haltCurrentVoice() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    currentUtterance = null;
  }

  function stopAmbience(immediate = true) {
    if (ambienceFadeTimer) {
      clearInterval(ambienceFadeTimer);
      ambienceFadeTimer = null;
    }
    if (!ambienceAudio) {
      ambienceName = "";
      return;
    }
    const audio = ambienceAudio;
    if (immediate) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
      ambienceAudio = null;
      ambienceName = "";
      return;
    }
    const startVolume = audio.volume;
    const started = Date.now();
    ambienceFadeTimer = setInterval(() => {
      const progress = Math.min(1, (Date.now() - started) / 650);
      audio.volume = Math.max(0, startVolume * (1 - progress));
      if (progress >= 1) {
        clearInterval(ambienceFadeTimer);
        ambienceFadeTimer = null;
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch (_) {}
        if (ambienceAudio === audio) {
          ambienceAudio = null;
          ambienceName = "";
        }
      }
    }, 45);
  }

  function startAmbience(name) {
    if (!ambienceEnabled || !name || !ambienceMap[name]) return;
    if (ambienceAudio && ambienceName === name) {
      if (ambienceAudio.paused) ambienceAudio.play().catch(() => {});
      return;
    }
    stopAmbience(true);
    const audio = new Audio(audioUrl(ambienceMap[name]));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.38;
    ambienceAudio = audio;
    ambienceName = name;
    const promise = audio.play();
    if (promise && promise.catch) promise.catch(() => {});
  }

  function approximatePitch(voice) {
    if (voice === "bobo") return 1.16;
    if (voice === "anan") return 1.18;
    if (voice === "mia") return 1.08;
    if (voice === "leo") return 0.96;
    if (voice === "teacher" || voice === "grandma") return 1.02;
    if (voice === "farmer") return 0.84;
    if (voice === "driver") return 0.9;
    const config = voiceCast[voice] || {};
    return /Male|Andrew|Brian|Guy|Christopher|Eric|Roger|Steffan/i.test(config.voice || "") ? 0.92 : 1.03;
  }

  function fallbackSpeak(text, voice, slow, activeToken, onEnd) {
    if (!("speechSynthesis" in window)) {
      const timer = setTimeout(() => {
        if (onEnd) onEnd();
      }, 700);
      return { timer, utterance: null };
    }
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = slow ? 0.7 : 0.92;
    utterance.pitch = approximatePitch(voice);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const preferred =
      voices.find((item) => /Google US English|Microsoft Aria|Microsoft Jenny|Samantha/i.test(item.name)) ||
      voices.find((item) => /^en-US/i.test(item.lang)) ||
      voices.find((item) => /^en/i.test(item.lang));
    if (preferred) utterance.voice = preferred;
    const finish = () => {
      if (currentUtterance === utterance) currentUtterance = null;
      if (onEnd) onEnd();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return { timer: null, utterance };
  }

  function stateFromDialogue(extra = {}) {
    if (!dialogue) return Object.assign({}, getState(), extra);
    const line = dialogue.lines[dialogue.index] || null;
    return emit(
      Object.assign(
        {
          mode: "dialogue",
          playing: Boolean(line) && !dialogue.paused && dialogue.index < dialogue.lines.length,
          paused: Boolean(dialogue.paused),
          text: line ? line.text : "",
          voice: line ? line.voice : "",
          index: dialogue.index,
          slow: Boolean(dialogue.slow),
          ambience: dialogue.ambience || "",
          finished: dialogue.index >= dialogue.lines.length
        },
        extra
      )
    );
  }

  function stopAll(emitState = true) {
    token += 1;
    if (dialogue && dialogue.timer) clearTimeout(dialogue.timer);
    if (dialogue && dialogue.fallbackTimer) clearTimeout(dialogue.fallbackTimer);
    dialogue = null;
    single = null;
    haltCurrentVoice();
    stopAmbience(true);
    if (emitState) emit({ mode: "idle", playing: false, paused: false, text: "", voice: "", index: -1 });
  }

  function stop() {
    stopAll(true);
  }

  function playText(text, options = {}) {
    if (!text || !enabled) return false;
    stopAll(false);
    const voice = options.voice || "narrator";
    const slow = Boolean(options.slow);
    const activeToken = ++token;
    const audioFile = resolveFile(text, voice);
    single = { text, voice, slow, audio: null };
    emit({
      mode: "single",
      playing: true,
      paused: false,
      text,
      voice,
      index: -1,
      slow
    });

    const finish = () => {
      if (activeToken !== token) return;
      single = null;
      currentAudio = null;
      emit({ mode: "idle", playing: false, paused: false, text: "", voice: "", index: -1 });
      if (typeof options.onDone === "function") options.onDone();
    };

    if (!audioFile) {
      const fallback = fallbackSpeak(text, voice, slow, activeToken, finish);
      single.fallbackTimer = fallback.timer;
      return true;
    }

    const audio = new Audio(audioUrl(audioFile));
    audio.preload = "auto";
    audio.playbackRate = slow ? 0.78 : 1;
    audio.preservesPitch = true;
    audio.webkitPreservesPitch = true;
    audio.volume = 1;
    currentAudio = audio;
    single.audio = audio;

    audio.addEventListener("ended", finish, { once: true });
    audio.addEventListener(
      "error",
      () => {
        if (activeToken !== token) return;
        currentAudio = null;
        single.audio = null;
        const fallback = fallbackSpeak(text, voice, slow, activeToken, finish);
        if (single) single.fallbackTimer = fallback.timer;
      },
      { once: true }
    );
    const promise = audio.play();
    if (promise && promise.catch) {
      promise.catch(() => {
        if (activeToken !== token) return;
        currentAudio = null;
        single.audio = null;
        const fallback = fallbackSpeak(text, voice, slow, activeToken, finish);
        if (single) single.fallbackTimer = fallback.timer;
      });
    }
    return true;
  }

  function normalizeDialogueLines(lines) {
    return (lines || [])
      .map((line) => {
        if (typeof line === "string") return { text: line, voice: "narrator" };
        return {
          text: line.en || line.text || "",
          voice: line.speaker || line.voice || "narrator"
        };
      })
      .filter((line) => line.text);
  }

  function finishDialogue(activeToken) {
    if (!dialogue || activeToken !== token) return;
    const done = dialogue.onDone;
    dialogue.index = dialogue.lines.length;
    dialogue.audio = null;
    currentAudio = null;
    stateFromDialogue({ playing: false, paused: false, finished: true });
    stopAmbience(false);
    dialogue = null;
    if (typeof done === "function") done();
  }

  function playDialogueIndex(index) {
    if (!dialogue) return;
    const activeToken = token;
    if (dialogue.timer) {
      clearTimeout(dialogue.timer);
      dialogue.timer = null;
    }
    if (index >= dialogue.lines.length) {
      finishDialogue(activeToken);
      return;
    }
    dialogue.index = index;
    dialogue.paused = false;
    const line = dialogue.lines[index];
    stateFromDialogue();
    if (typeof dialogue.onLine === "function") dialogue.onLine(index, "start");

    const next = () => {
      if (!dialogue || activeToken !== token) return;
      if (typeof dialogue.onLine === "function") dialogue.onLine(index, "end");
      dialogue.audio = null;
      currentAudio = null;
      dialogue.timer = setTimeout(() => {
        if (dialogue && activeToken === token && !dialogue.paused) {
          playDialogueIndex(index + 1);
        }
      }, 230);
    };

    const audioFile = resolveFile(line.text, line.voice);
    if (!audioFile) {
      const fallback = fallbackSpeak(line.text, line.voice, dialogue.slow, activeToken, next);
      dialogue.fallbackTimer = fallback.timer;
      dialogue.audio = null;
      return;
    }

    const audio = new Audio(audioUrl(audioFile));
    audio.preload = "auto";
    audio.playbackRate = dialogue.slow ? 0.8 : 1;
    audio.preservesPitch = true;
    audio.webkitPreservesPitch = true;
    audio.volume = 1;
    dialogue.audio = audio;
    currentAudio = audio;
    let fallbackStarted = false;

    const useFallback = () => {
      if (!dialogue || activeToken !== token || dialogue.audio !== audio || fallbackStarted) return;
      fallbackStarted = true;
      dialogue.audio = null;
      currentAudio = null;
      const fallback = fallbackSpeak(line.text, line.voice, dialogue.slow, activeToken, next);
      if (dialogue) dialogue.fallbackTimer = fallback.timer;
    };

    audio.addEventListener(
      "ended",
      () => {
        if (!dialogue || activeToken !== token || dialogue.audio !== audio) return;
        next();
      },
      { once: true }
    );
    audio.addEventListener("error", useFallback, { once: true });
    const promise = audio.play();
    if (promise && promise.catch) promise.catch(useFallback);
  }

  function playDialogue(lines, options = {}) {
    if (!enabled) return false;
    const normalized = normalizeDialogueLines(lines);
    if (!normalized.length) return false;
    stopAll(false);
    const activeToken = ++token;
    const startIndex = Math.max(0, Math.min(normalized.length - 1, Number(options.startIndex) || 0));
    dialogue = {
      token: activeToken,
      lines: normalized,
      index: startIndex,
      paused: false,
      slow: Boolean(options.slow),
      ambience: options.ambience || "",
      onLine: options.onLine,
      onDone: options.onDone,
      timer: null,
      fallbackTimer: null,
      audio: null
    };
    if (dialogue.ambience) startAmbience(dialogue.ambience);
    playDialogueIndex(startIndex);
    return true;
  }

  function pauseDialogue() {
    if (!dialogue || dialogue.paused) return;
    dialogue.paused = true;
    if (dialogue.audio) {
      try {
        dialogue.audio.pause();
      } catch (_) {}
    }
    if (ambienceAudio) {
      try {
        ambienceAudio.pause();
      } catch (_) {}
    }
    if ("speechSynthesis" in window && currentUtterance) {
      try {
        window.speechSynthesis.pause();
      } catch (_) {}
    }
    stateFromDialogue({ playing: false, paused: true });
  }

  function resumeDialogue() {
    if (!dialogue || !dialogue.paused) return;
    dialogue.paused = false;
    if (dialogue.ambience) startAmbience(dialogue.ambience);
    if (dialogue.audio) {
      dialogue.audio.play().catch(() => {});
    } else if ("speechSynthesis" in window && currentUtterance) {
      try {
        window.speechSynthesis.resume();
      } catch (_) {}
    } else {
      playDialogueIndex(dialogue.index);
      return;
    }
    stateFromDialogue({ playing: true, paused: false });
  }

  function seekDialogue(index) {
    if (!dialogue) return false;
    const target = Math.max(0, Math.min(dialogue.lines.length - 1, Number(index) || 0));
    if (dialogue.timer) {
      clearTimeout(dialogue.timer);
      dialogue.timer = null;
    }
    if (dialogue.fallbackTimer) {
      clearTimeout(dialogue.fallbackTimer);
      dialogue.fallbackTimer = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    if (dialogue.audio) {
      try {
        dialogue.audio.pause();
        dialogue.audio.currentTime = 0;
      } catch (_) {}
    }
    dialogue.audio = null;
    currentAudio = null;
    dialogue.paused = false;
    if (dialogue.ambience) startAmbience(dialogue.ambience);
    playDialogueIndex(target);
    return true;
  }

  function setDialogueSlow(slow) {
    if (!dialogue) return;
    dialogue.slow = Boolean(slow);
    if (dialogue.audio) {
      dialogue.audio.playbackRate = dialogue.slow ? 0.8 : 1;
      dialogue.audio.preservesPitch = true;
      dialogue.audio.webkitPreservesPitch = true;
    }
    stateFromDialogue();
  }

  function stopDialogue() {
    if (!dialogue) {
      stopAll(true);
      return;
    }
    const lastIndex = dialogue.index;
    const onLine = dialogue.onLine;
    if (onLine) onLine(lastIndex, "stop");
    stopAll(true);
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    if (!enabled) stopAll(false);
    emit({ enabled });
  }

  function setAmbienceEnabled(value) {
    ambienceEnabled = Boolean(value);
    if (!ambienceEnabled) {
      stopAmbience(true);
    } else if (dialogue && dialogue.ambience) {
      startAmbience(dialogue.ambience);
    }
    emit({ ambienceEnabled });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getState() {
    let base = {
      mode: "idle",
      playing: false,
      paused: false,
      text: "",
      voice: "",
      index: -1,
      slow: false,
      finished: false
    };
    if (single) {
      base = Object.assign(base, {
        mode: "single",
        playing: Boolean(single.audio && !single.audio.paused) || Boolean(single.fallbackTimer),
        text: single.text,
        voice: single.voice,
        slow: single.slow
      });
    } else if (dialogue) {
      const line = dialogue.lines[dialogue.index] || null;
      base = Object.assign(base, {
        mode: "dialogue",
        playing: Boolean(line) && !dialogue.paused && dialogue.index < dialogue.lines.length,
        paused: Boolean(dialogue.paused),
        text: line ? line.text : "",
        voice: line ? line.voice : "",
        index: dialogue.index,
        slow: Boolean(dialogue.slow),
        finished: dialogue.index >= dialogue.lines.length
      });
    }
    base.enabled = enabled;
    base.ambienceEnabled = ambienceEnabled;
    base.ambience = ambienceName;
    return base;
  }

  window.SoundPostAudio = {
    playText,
    playDialogue,
    pauseDialogue,
    resumeDialogue,
    seekDialogue,
    setDialogueSlow,
    stopDialogue,
    stop,
    stopAmbience: () => stopAmbience(true),
    playSfx,
    setEnabled,
    setAmbienceEnabled,
    getEnabled: () => enabled,
    getAmbienceEnabled: () => ambienceEnabled,
    subscribe,
    getState
  };
})();
