(function () {
  "use strict";

  const DATA = window.SoundPostData;
  const ART = window.SoundPostIllustrations;
  const AUDIO = window.SoundPostAudio;
  const UNITS = DATA.units;
  const UNIT_MAP = new Map(UNITS.map((unit) => [unit.id, unit]));
  const SKILL_ORDER = DATA.skillOrder;
  const CORE_SKILLS = DATA.coreSkills;
  const SKILL_META = DATA.skillMeta;
  const STORAGE_KEY = "popo-sound-post:fltrp:v1";
  const DAY = 24 * 60 * 60 * 1000;
  const AVATARS = ["🌱", "🌟", "🐣", "🐳", "🦊", "🐼"];
  const NODE_POSITIONS = [
    [10, 13],
    [25, 29],
    [42, 12],
    [59, 28],
    [76, 12],
    [91, 28],
    [10, 60],
    [25, 78],
    [42, 59],
    [60, 78],
    [77, 59],
    [91, 76]
  ];
  const POPO_LINES = [
    { zh: "慢慢来，啵啵会陪你听清楚。", en: "You can do it!" },
    { zh: "今天也一起送一封声音信吧！", en: "Let's play!" },
    { zh: "敢开口，就是很棒的邮差。", en: "Well done!" },
    { zh: "听不清没关系，我们再来一次。", en: "Hello!" },
    { zh: "谢谢你愿意帮助啵啵。", en: "Thank you!" }
  ];
  const PRAISE_LINES = [
    "你把声音里的线索听清楚啦。",
    "你先想了一遍，再稳稳地做了出来。",
    "这句话已经能送到岛民手里了。",
    "你不是抢答，而是认真找到了答案。",
    "你帮啵啵解决了一个真实的小问题。"
  ];

  let view = "home";
  let state = loadState();
  let modal = null;
  let session = null;
  let activity = null;
  let lastSession = null;
  let parentUnlocked = false;
  let parentTab = "tonight";
  let parentUnitId = "u1";
  let quickParentUnitId = "u1";
  let selectedPostcardUnitId = "u1";
  let resetArmed = false;
  let storageAvailable = true;
  let mediaCleanup = null;
  let recordTimer = null;
  let audioSyncBound = false;
  let toastTimer = null;

  const appEl = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");
  const confettiRoot = document.getElementById("confetti-root");

  function freshSkill() {
    return {
      done: false,
      bright: false,
      plays: 0,
      helpCount: 0,
      wrongCount: 0,
      lastPlayed: null,
      nextDue: null
    };
  }

  function freshUnitState() {
    return {
      skills: Object.fromEntries(SKILL_ORDER.map((skill) => [skill, freshSkill()])),
      completedAt: null,
      fullBloomAt: null,
      postcardDate: null
    };
  }

  function freshState() {
    return {
      version: 1,
      name: "小邮差",
      avatar: "🌱",
      settings: {
        sound: true,
        reduceMotion: false,
        slowSpeech: false
      },
      units: Object.fromEntries(UNITS.map((unit) => [unit.id, freshUnitState()])),
      logs: [],
      sessions: [],
      lastUnitId: "u1",
      createdAt: Date.now()
    };
  }

  function mergeState(raw) {
    const base = freshState();
    if (!raw || typeof raw !== "object") return base;
    const merged = {
      ...base,
      ...raw,
      settings: { ...base.settings, ...(raw.settings || {}) },
      units: base.units,
      logs: Array.isArray(raw.logs) ? raw.logs : [],
      sessions: Array.isArray(raw.sessions) ? raw.sessions : []
    };
    merged.name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 10) : base.name;
    merged.avatar = AVATARS.includes(raw.avatar) ? raw.avatar : base.avatar;
    merged.lastUnitId = UNIT_MAP.has(raw.lastUnitId) ? raw.lastUnitId : "u1";
    for (const unit of UNITS) {
      const saved = raw.units && raw.units[unit.id];
      if (!saved) continue;
      const next = freshUnitState();
      next.completedAt = saved.completedAt || null;
      next.fullBloomAt = saved.fullBloomAt || null;
      next.postcardDate = saved.postcardDate || null;
      for (const skill of SKILL_ORDER) {
        next.skills[skill] = { ...freshSkill(), ...(saved.skills && saved.skills[skill]) };
      }
      merged.units[unit.id] = next;
    }
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return mergeState(raw ? JSON.parse(raw) : null);
    } catch (_) {
      storageAvailable = false;
      return freshState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      storageAvailable = false;
    }
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function formatDate(timestamp, withYear = false) {
    if (!timestamp) return "还没记录";
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("zh-CN", {
      ...(withYear ? { year: "numeric" } : {}),
      month: "long",
      day: "numeric"
    }).format(date);
  }

  function formatShortDate(timestamp) {
    const date = new Date(timestamp);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function localDayKey(timestamp = Date.now()) {
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function unitState(unitId) {
    return state.units[unitId];
  }

  function coreDoneCount(unitId) {
    const us = unitState(unitId);
    return CORE_SKILLS.filter((skill) => us.skills[skill].done).length;
  }

  function totalSkillCount(unitId) {
    const us = unitState(unitId);
    return SKILL_ORDER.filter((skill) => us.skills[skill].done).length;
  }

  function brightCount(unitId) {
    const us = unitState(unitId);
    return SKILL_ORDER.filter((skill) => us.skills[skill].bright).length;
  }

  function unitStatus(unitId) {
    const us = unitState(unitId);
    if (us.fullBloomAt) return "full";
    if (us.completedAt) return "done";
    if (totalSkillCount(unitId) > 0) return "doing";
    return "new";
  }

  function recommendUnitId() {
    const incomplete = UNITS.find((unit) => coreDoneCount(unit.id) < CORE_SKILLS.length);
    if (incomplete) return incomplete.id;
    const bonusMissing = UNITS.find((unit) => !unitState(unit.id).skills.teach.done);
    if (bonusMissing) return bonusMissing.id;
    const sorted = UNITS.slice().sort((a, b) => {
      const aLast = Math.min(...CORE_SKILLS.map((skill) => unitState(a.id).skills[skill].lastPlayed || 0));
      const bLast = Math.min(...CORE_SKILLS.map((skill) => unitState(b.id).skills[skill].lastPlayed || 0));
      return aLast - bLast;
    });
    return sorted[0].id;
  }

  function getDueItems() {
    const now = Date.now();
    const due = [];
    for (const unit of UNITS) {
      const us = unitState(unit.id);
      for (const skill of SKILL_ORDER) {
        const entry = us.skills[skill];
        if (entry.done && entry.nextDue && entry.nextDue <= now) {
          due.push({ unitId: unit.id, skill, nextDue: entry.nextDue, mode: "review" });
        }
      }
    }
    return due.sort((a, b) => a.nextDue - b.nextDue);
  }

  function nextUnitId(unitId) {
    const index = UNITS.findIndex((unit) => unit.id === unitId);
    return UNITS[(index + 1) % UNITS.length].id;
  }

  function getReviewStep(excludeKeys = []) {
    const excluded = new Set(excludeKeys);
    const due = getDueItems().find((item) => !excluded.has(`${item.unitId}:${item.skill}`));
    if (due) return { unitId: due.unitId, skill: due.skill, mode: "review" };
    const candidates = [];
    for (const unit of UNITS) {
      const us = unitState(unit.id);
      for (const skill of SKILL_ORDER) {
        const entry = us.skills[skill];
        if (entry.done) {
          candidates.push({
            unitId: unit.id,
            skill,
            mode: "review",
            score: (entry.bright ? 0 : DAY * 20) + (entry.lastPlayed || 0)
          });
        }
      }
    }
    candidates.sort((a, b) => a.score - b.score);
    const found = candidates.find((item) => !excluded.has(`${item.unitId}:${item.skill}`));
    return found ? { unitId: found.unitId, skill: found.skill, mode: "review" } : null;
  }

  function buildShortSteps() {
    const recId = recommendUnitId();
    const us = unitState(recId);
    const steps = [];
    const missing = CORE_SKILLS.filter((skill) => !us.skills[skill].done);
    for (const skill of missing) steps.push({ unitId: recId, skill, mode: "main" });
    const keys = steps.map((step) => `${step.unitId}:${step.skill}`);
    if (steps.length < 4 && !us.skills.teach.done) {
      steps.push({ unitId: recId, skill: "teach", mode: "main" });
      keys.push(`${recId}:teach`);
    }
    while (steps.length < 4) {
      const review = getReviewStep(keys);
      if (!review) break;
      steps.push(review);
      keys.push(`${review.unitId}:${review.skill}`);
    }
    if (steps.length === 0) {
      steps.push({ unitId: recId, skill: "listen", mode: "review" });
      steps.push({ unitId: recId, skill: "train", mode: "review" });
      steps.push({ unitId: recId, skill: "speak", mode: "review" });
    }
    return steps;
  }

  function buildLongSteps() {
    const recId = recommendUnitId();
    const recUs = unitState(recId);
    const recCoreMissing = CORE_SKILLS.some((skill) => !recUs.skills[skill].done);
    const steps = [];
    const keys = new Set();
    const due = getDueItems();
    for (const item of due) {
      if (steps.length >= 2) break;
      const key = `${item.unitId}:${item.skill}`;
      if (keys.has(key)) continue;
      steps.push({ unitId: item.unitId, skill: item.skill, mode: "review" });
      keys.add(key);
    }
    for (const skill of SKILL_ORDER) {
      const key = `${recId}:${skill}`;
      if (keys.has(key)) continue;
      if (skill === "teach" && !recCoreMissing && steps.length >= 5) continue;
      steps.push({ unitId: recId, skill, mode: "main" });
      keys.add(key);
    }
    let nextId = nextUnitId(recId);
    let guard = 0;
    while (steps.length < 7 && guard < 4) {
      const next = UNIT_MAP.get(nextId);
      for (const skill of ["listen", "stamp", "train", "speak"]) {
        if (steps.length >= 7) break;
        const key = `${next.id}:${skill}`;
        if (keys.has(key)) continue;
        steps.push({
          unitId: next.id,
          skill,
          mode: unitState(next.id).skills[skill].done ? "review" : "preview"
        });
        keys.add(key);
      }
      nextId = nextUnitId(nextId);
      guard += 1;
    }
    while (steps.length < 7) {
      const review = getReviewStep([...keys]);
      if (!review) break;
      steps.push(review);
      keys.add(`${review.unitId}:${review.skill}`);
    }
    return steps.slice(0, 7);
  }

  function buildUnitSteps(unitId) {
    return SKILL_ORDER.map((skill) => ({ unitId, skill, mode: "main" }));
  }

  function buildReviewSteps() {
    const steps = [];
    const keys = new Set();
    for (const item of getDueItems()) {
      const key = `${item.unitId}:${item.skill}`;
      if (keys.has(key)) continue;
      steps.push({ unitId: item.unitId, skill: item.skill, mode: "review" });
      keys.add(key);
      if (steps.length >= 4) break;
    }
    while (steps.length < 4) {
      const review = getReviewStep([...keys]);
      if (!review) break;
      steps.push(review);
      keys.add(`${review.unitId}:${review.skill}`);
    }
    if (steps.length === 0) {
      steps.push({ unitId: "u1", skill: "listen", mode: "review" });
    }
    return steps;
  }

  function startSession(type, steps, title) {
    if (!steps || !steps.length) {
      showToast("啵啵还没有找到合适的包裹，先从声音地图挑一站吧。");
      return;
    }
    cleanupMedia();
    closeModal();
    session = {
      id: `s-${Date.now()}`,
      type,
      title,
      steps,
      index: 0,
      startedAt: Date.now(),
      stepStartedAt: Date.now(),
      results: [],
      newPostcards: []
    };
    loadStep();
    view = "game";
    renderApp();
    window.scrollTo(0, 0);
  }

  function startShortRoute() {
    startSession("short", buildShortSteps(), "送一封信 · 5分钟");
  }

  function startLongRoute() {
    startSession("long", buildLongSteps(), "开一班邮车 · 15分钟");
  }

  function startUnit(unitId, skill = null) {
    const unit = UNIT_MAP.get(unitId);
    if (!unit) return;
    if (skill) {
      startSession("single", [{ unitId, skill, mode: "main" }], `单练 · ${unit.station} · ${SKILL_META[skill].name}`);
    } else {
      startSession("unit", buildUnitSteps(unitId), `${unit.station} · 完整送信`);
    }
  }

  function startReview() {
    startSession("review", buildReviewSteps(), "重逢包裹");
  }

  function createActivity(step) {
    const unit = UNIT_MAP.get(step.unitId);
    const base = {
      step,
      unit,
      skill: step.skill,
      startedAt: Date.now(),
      helpUsed: 0,
      wrongTotal: 0,
      wrongThisSub: 0,
      hintLevel: 0,
      reveal: false,
      solved: false,
      feedback: null,
      bubbleOverride: null,
      cycle: unitState(unit.id).skills[step.skill].plays || 0
    };
    if (step.skill === "listen") {
      const pool = unit.listenWordIds.map((index) => unit.words[index]);
      const targetWord = pool[base.cycle % pool.length];
      const wordDistractors = shuffle(pool.filter((word) => word.en !== targetWord.en)).slice(0, 2);
      const wordOptions = shuffle([targetWord, ...wordDistractors]).map((word) => ({
        ...word,
        correct: word.en === targetWord.en
      }));
      const sentenceTarget = unit.listenSentence;
      const otherZh = [...new Set(UNITS.map((item) => item.listenSentence.zh))].filter(
        (zh) => zh !== sentenceTarget.zh
      );
      const sentenceDistractors = shuffle(otherZh).slice(0, 2);
      const sentenceOptions = shuffle([
        { zh: sentenceTarget.zh, en: sentenceTarget.en, correct: true },
        ...sentenceDistractors.map((zh) => ({ zh, en: "", correct: false }))
      ]);
      return {
        ...base,
        subtasks: [
          { kind: "word", target: targetWord, options: wordOptions, audio: targetWord.en },
          { kind: "sentence", target: sentenceTarget, options: sentenceOptions, audio: sentenceTarget.en }
        ],
        subIndex: 0
      };
    }
    if (step.skill === "stamp") {
      const target = unit.stamp;
      return {
        ...base,
        target,
        shuffledChunks: shuffle(target.chunks.map((text, index) => ({ text, index }))),
        selectedChunks: [],
        stage: "build"
      };
    }
    if (step.skill === "train") {
      const targetTokens = unit.trainSentence.en
        .trim()
        .split(/\s+/)
        .map((text, index) => ({ text, index }));
      return {
        ...base,
        target: unit.trainSentence,
        targetTokens,
        shuffledTokens: shuffle(targetTokens),
        selectedTokens: []
      };
    }
    if (step.skill === "speak") {
      const rp = unit.roleplay;
      return {
        ...base,
        phase: "choose",
        options: shuffle(rp.options.map((option, index) => ({ ...option, index }))),
        recordingUrl: null,
        recording: false,
        recordUnsupported: false,
        selfTries: 0
      };
    }
    if (step.skill === "teach") {
      const teach = unit.teach;
      return {
        ...base,
        phase: "sentence",
        sentenceOptions: shuffle([
          { text: teach.right, correct: true },
          { text: teach.wrong, correct: false }
        ]),
        reasonOptions: shuffle(teach.reasons.map((reason, index) => ({ ...reason, index })))
      };
    }
    return base;
  }

  function loadStep() {
    cleanupMedia();
    if (!session) return;
    const step = session.steps[session.index];
    session.stepStartedAt = Date.now();
    activity = createActivity(step);
  }

  function cleanupMedia() {
    if (recordTimer) {
      clearInterval(recordTimer);
      recordTimer = null;
    }
    if (mediaCleanup) {
      try {
        mediaCleanup();
      } catch (_) {}
      mediaCleanup = null;
    }
    if (activity && activity.recordingUrl) {
      try {
        URL.revokeObjectURL(activity.recordingUrl);
      } catch (_) {}
      activity.recordingUrl = null;
    }
  }

  function setBubble(text, mood = "happy") {
    if (!activity) return;
    activity.bubbleOverride = text ? { text, mood } : null;
  }

  function useHint() {
    if (!activity || activity.solved) return;
    if (activity.hintLevel >= 2) {
      showToast("线索已经全部打开啦，慢慢试，不着急。");
      return;
    }
    activity.hintLevel += 1;
    activity.helpUsed += 1;
    if (activity.hintLevel >= 2) activity.reveal = true;
    let text = "再听一次，答案藏在声音里。";
    if (activity.skill === "listen") {
      const sub = activity.subtasks[activity.subIndex];
      text =
        activity.hintLevel === 1
          ? sub.kind === "word"
            ? `先听开头的音，它说的是“${sub.target.zh}”。`
            : "先听句子的第一个词和最后一个词，再想想中文意思。"
          : "正确的包裹已经被轻轻点亮啦，再听一次吧。";
    } else if (activity.skill === "stamp") {
      text =
        activity.hintLevel === 1
          ? activity.target.tip
          : `下一个声音块是 ${activity.target.chunks[activity.selectedChunks.length] || "最后一个"}。`;
    } else if (activity.skill === "train") {
      const next = activity.targetTokens[activity.selectedTokens.length];
      text =
        activity.hintLevel === 1
          ? `先找句子的开头：${activity.targetTokens[0].text}，再按意思一节节接上。`
          : `下一节车厢是 ${next ? next.text : "最后一句"}。`;
    } else if (activity.skill === "speak") {
      text =
        activity.phase === "choose"
          ? activity.unit.roleplay.tip
          : "先听示范，再把每个词块连起来说。说慢一点也很好听。";
    } else if (activity.skill === "teach") {
      text =
        activity.phase === "sentence"
          ? "先看哪一句既保留了意思，又用对了词形或小词。"
          : "想一想：啵啵刚刚是在哪个词或哪个搭配上迷路了？";
    }
    setBubble(text, "thinking");
    AUDIO.playSfx("tap");
    renderApp();
  }

  function registerWrong(message) {
    if (!activity) return;
    activity.wrongTotal += 1;
    activity.wrongThisSub += 1;
    if (activity.wrongThisSub >= 2) activity.reveal = true;
    setBubble(message, "thinking");
    AUDIO.playSfx("wrong");
    renderApp();
  }

  function chooseListen(index) {
    if (!activity || activity.skill !== "listen" || activity.solved) return;
    const sub = activity.subtasks[activity.subIndex];
    if (activity.feedback) return;
    const option = sub.options[index];
    if (!option) return;
    if (!option.correct) {
      activity.disabledListen = activity.disabledListen || [];
      activity.disabledListen.push(index);
      const message =
        sub.kind === "word"
          ? `这个包裹好像不太像。再听一次开头的声音，也可以点“慢一点”。`
          : "这句话和选项的意思还差一点。先听第一个词，再听最后一个词。";
      registerWrong(message);
      return;
    }
    activity.feedback = {
      type: "correct",
      title: sub.kind === "word" ? `听见啦，就是 ${sub.target.en}！` : "你听懂了整句话！",
      detail:
        sub.kind === "word"
          ? `${sub.target.emoji} ${sub.target.zh}。声音和意思对上啦。`
          : `${sub.target.en} — ${sub.target.zh}`
    };
    setBubble(PRAISE_LINES[Math.floor(Math.random() * PRAISE_LINES.length)], "cheer");
    AUDIO.playSfx("correct");
    renderApp();
  }

  function continueListen() {
    if (!activity || activity.skill !== "listen" || !activity.feedback) return;
    if (activity.subIndex < activity.subtasks.length - 1) {
      activity.subIndex += 1;
      activity.feedback = null;
      activity.wrongThisSub = 0;
      activity.reveal = activity.hintLevel >= 2;
      activity.disabledListen = [];
      setBubble("下一段声音来啦。先听，再看选项。", "happy");
      renderApp();
    } else {
      activity.solved = true;
      finishStep();
    }
  }

  function chooseChunk(index) {
    if (!activity || activity.skill !== "stamp" || activity.solved || activity.stage === "ready") return;
    const chunk = activity.shuffledChunks[index];
    if (!chunk) return;
    const expected = activity.target.chunks[activity.selectedChunks.length];
    if (chunk.text !== expected) {
      registerWrong(`这个声音块还不是下一节。想一想 ${activity.target.zh} 的开头，再听一遍。`);
      return;
    }
    activity.selectedChunks.push(chunk);
    activity.wrongThisSub = 0;
    if (activity.selectedChunks.length === activity.target.chunks.length) {
      activity.stage = "ready";
      setBubble("拼好啦！点一下，盖上拼读邮戳。", "cheer");
      AUDIO.playSfx("select");
    } else {
      setBubble("接上啦，继续找下一个声音块。", "happy");
      AUDIO.playSfx("select");
    }
    renderApp();
  }

  function stampWord() {
    if (!activity || activity.skill !== "stamp" || activity.stage !== "ready" || activity.solved) return;
    activity.solved = true;
    activity.feedback = {
      type: "correct",
      title: "拼读邮戳盖得刚刚好！",
      detail: `${activity.target.word} = ${activity.target.chunks.join(" · ")} · ${activity.target.zh}`
    };
    setBubble("咚！这枚拼读邮戳亮闪闪的。", "cheer");
    AUDIO.playSfx("stamp");
    AUDIO.playText(activity.target.word);
    renderApp();
  }

  function chooseToken(index) {
    if (!activity || activity.skill !== "train" || activity.solved) return;
    const token = activity.shuffledTokens[index];
    if (!token || activity.selectedTokens.some((item) => item.index === token.index)) return;
    const expected = activity.targetTokens[activity.selectedTokens.length];
    if (!expected || token.text !== expected.text) {
      registerWrong(`这节车厢接不上。句子的下一段是 ${expected ? expected.text : "结尾"}，再找找看。`);
      return;
    }
    activity.selectedTokens.push(token);
    activity.wrongThisSub = 0;
    if (activity.selectedTokens.length === activity.targetTokens.length) {
      activity.solved = true;
      activity.feedback = {
        type: "correct",
        title: "句子小火车顺利出发！",
        detail: `${activity.target.en} — ${activity.target.zh}`
      };
      setBubble("呜呜——这句话完整地送到啦！", "cheer");
      AUDIO.playSfx("train");
      AUDIO.playText(activity.target.en);
    } else {
      setBubble("接得真稳，再找下一节车厢。", "happy");
      AUDIO.playSfx("select");
    }
    renderApp();
  }

  function chooseReply(index) {
    if (!activity || activity.skill !== "speak" || activity.phase !== "choose" || activity.solved) return;
    const option = activity.options[index];
    if (!option) return;
    if (!option.correct) {
      activity.disabledReplies = activity.disabledReplies || [];
      activity.disabledReplies.push(index);
      registerWrong(activity.unit.roleplay.tip);
      return;
    }
    activity.phase = "speak";
    activity.wrongThisSub = 0;
    activity.reveal = activity.hintLevel >= 2;
    setBubble("回应选对啦！点开喇叭跟啵啵说一遍，再大声送出去。", "cheer");
    AUDIO.playSfx("correct");
    AUDIO.playText(activity.unit.roleplay.model);
    renderApp();
  }

  async function startRecording() {
    if (!activity || activity.skill !== "speak" || activity.phase !== "speak") return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      activity.recordUnsupported = true;
      setBubble("这台设备暂时不能录音。没关系，直接大声说出来，再点“我说清楚啦”。", "happy");
      showToast("当前浏览器不支持录音，可以直接开口说，再自己确认。");
      renderApp();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!activity || activity.skill !== "speak" || activity.phase !== "speak") {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      activity.mediaRecorder = recorder;
      activity.mediaStream = stream;
      activity.recordStart = Date.now();
      activity.recording = true;
      if (activity.recordingUrl) {
        URL.revokeObjectURL(activity.recordingUrl);
        activity.recordingUrl = null;
      }
      mediaCleanup = () => {
        try {
          if (recorder.state !== "inactive") recorder.stop();
        } catch (_) {}
        stream.getTracks().forEach((track) => {
          try {
            track.stop();
          } catch (_) {}
        });
      };
      recorder.addEventListener("dataavailable", (event) => {
        if (event.data && event.data.size > 0) chunks.push(event.data);
      });
      recorder.addEventListener("stop", () => {
        stream.getTracks().forEach((track) => {
          try {
            track.stop();
          } catch (_) {}
        });
        if (recordTimer) {
          clearInterval(recordTimer);
          recordTimer = null;
        }
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (activity && activity.mediaRecorder === recorder) {
          activity.recording = false;
          activity.recordingUrl = URL.createObjectURL(blob);
          activity.mediaRecorder = null;
          activity.mediaStream = null;
          mediaCleanup = null;
          setBubble("录好啦！听听自己的声音，也可以再录一次。", "happy");
          renderApp();
        }
      });
      recorder.start();
      setBubble("正在录下你的声音，慢慢说，不着急。", "happy");
      AUDIO.playSfx("record");
      renderApp();
      recordTimer = setInterval(() => {
        if (!activity || !activity.recording) return;
        const seconds = Math.min(30, Math.floor((Date.now() - activity.recordStart) / 1000));
        document.querySelectorAll("[data-record-time]").forEach((el) => {
          el.textContent = `00:${String(seconds).padStart(2, "0")}`;
        });
        if (seconds >= 30) stopRecording();
      }, 250);
    } catch (_) {
      activity.recording = false;
      activity.recordUnsupported = true;
      setBubble("没有拿到麦克风也没关系。我们直接大声说，再点“我说清楚啦”。", "happy");
      showToast("没有获得麦克风权限，可直接开口说并自己确认。");
      renderApp();
    }
  }

  function stopRecording() {
    if (!activity || !activity.mediaRecorder) return;
    try {
      if (activity.mediaRecorder.state !== "inactive") activity.mediaRecorder.stop();
    } catch (_) {}
  }

  function playRecording() {
    if (!activity || !activity.recordingUrl) return;
    const audio = new Audio(activity.recordingUrl);
    audio.play().catch(() => showToast("再录一次试试，或者直接大声说也完全可以。"));
  }

  function selfAgain() {
    if (!activity || activity.skill !== "speak") return;
    activity.selfTries += 1;
    setBubble("再听一次，慢慢跟上啵啵的节奏。", "happy");
    AUDIO.playText(activity.unit.roleplay.model);
    renderApp();
  }

  function selfClear() {
    if (!activity || activity.skill !== "speak" || activity.phase !== "speak" || activity.solved) return;
    activity.solved = true;
    activity.feedback = {
      type: "correct",
      title: "这句话已经送达！",
      detail: `${activity.unit.roleplay.model} — ${activity.unit.roleplay.modelZh}`
    };
    setBubble("啵啵听见了！敢开口，就是今天最响亮的声音。", "cheer");
    AUDIO.playSfx("correct");
    renderApp();
  }

  function chooseTeachSentence(index) {
    if (!activity || activity.skill !== "teach" || activity.phase !== "sentence" || activity.solved) return;
    const option = activity.sentenceOptions[index];
    if (!option) return;
    if (!option.correct) {
      activity.disabledTeachSentences = activity.disabledTeachSentences || [];
      activity.disabledTeachSentences.push(index);
      registerWrong("这一句还带着啵啵的小错误。再找找词形或小词，哪一句更自然？");
      return;
    }
    activity.phase = "reason";
    activity.wrongThisSub = 0;
    activity.reveal = activity.hintLevel >= 2;
    setBubble("改对啦！再告诉啵啵为什么要这样说。", "cheer");
    AUDIO.playSfx("correct");
    AUDIO.playText(activity.unit.teach.right);
    renderApp();
  }

  function chooseTeachReason(index) {
    if (!activity || activity.skill !== "teach" || activity.phase !== "reason" || activity.solved) return;
    const option = activity.reasonOptions[index];
    if (!option) return;
    if (!option.correct) {
      activity.disabledTeachReasons = activity.disabledTeachReasons || [];
      activity.disabledTeachReasons.push(index);
      registerWrong("这个理由还没说到点子上。再看一眼刚刚改对的那句话。");
      return;
    }
    activity.solved = true;
    activity.feedback = {
      type: "correct",
      title: "你教会了啵啵！",
      detail: `${activity.unit.teach.wrong} → ${activity.unit.teach.right} · ${option.zh}`
    };
    setBubble("原来如此！小老师讲得真清楚。", "cheer");
    AUDIO.playSfx("correct");
    renderApp();
  }

  function finishStep() {
    if (!session || !activity || !activity.solved) return;
    const now = Date.now();
    const firstTry = activity.wrongTotal === 0 && activity.helpUsed === 0;
    const bright = firstTry;
    const us = unitState(activity.unit.id);
    const skillEntry = us.skills[activity.skill];
    const wasCoreDone = coreDoneCount(activity.unit.id);
    const beforeCompleted = Boolean(us.completedAt);
    skillEntry.done = true;
    skillEntry.plays = (skillEntry.plays || 0) + 1;
    skillEntry.bright = Boolean(skillEntry.bright || bright);
    skillEntry.helpCount = (skillEntry.helpCount || 0) + activity.helpUsed;
    skillEntry.wrongCount = (skillEntry.wrongCount || 0) + activity.wrongTotal;
    skillEntry.lastPlayed = now;
    const intervals = [1, 3, 7, 14, 30];
    const interval = firstTry ? intervals[Math.min(skillEntry.plays - 1, intervals.length - 1)] : 1;
    skillEntry.nextDue = now + interval * DAY;

    let newlyCompleted = false;
    if (!beforeCompleted && coreDoneCount(activity.unit.id) === CORE_SKILLS.length) {
      us.completedAt = now;
      us.postcardDate = now;
      newlyCompleted = true;
      session.newPostcards.push(activity.unit.id);
      state.lastUnitId = activity.unit.id;
    }
    if (totalSkillCount(activity.unit.id) === SKILL_ORDER.length && !us.fullBloomAt) {
      us.fullBloomAt = now;
    }
    state.logs.push({
      ts: now,
      unitId: activity.unit.id,
      skill: activity.skill,
      firstTry,
      bright,
      helpUsed: activity.helpUsed,
      wrongCount: activity.wrongTotal,
      durationSec: Math.max(1, Math.round((now - activity.startedAt) / 1000)),
      mode: activity.step.mode
    });
    state.logs = state.logs.slice(-800);
    session.results.push({
      unitId: activity.unit.id,
      skill: activity.skill,
      firstTry,
      bright,
      helpUsed: activity.helpUsed,
      wrongTotal: activity.wrongTotal,
      durationSec: Math.max(1, Math.round((now - activity.startedAt) / 1000)),
      mode: activity.step.mode,
      newlyCompleted
    });
    saveState();
    cleanupMedia();
    if (newlyCompleted) {
      AUDIO.playSfx("bloom");
      celebrate(30);
      showToast(`「${activity.unit.station}」点亮啦！声音明信片收进“我的邮局”。`, "success");
    }
    session.index += 1;
    if (session.index >= session.steps.length) {
      finishSession();
    } else {
      loadStep();
      renderApp();
      window.scrollTo(0, 0);
    }
  }

  function finishSession() {
    if (!session) return;
    cleanupMedia();
    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    session.durationSec = durationSec;
    state.sessions.push({
      id: session.id,
      type: session.type,
      title: session.title,
      startedAt: session.startedAt,
      endedAt: Date.now(),
      durationSec,
      results: session.results,
      newPostcards: session.newPostcards
    });
    state.sessions = state.sessions.slice(-80);
    saveState();
    lastSession = session;
    session = null;
    activity = null;
    view = "finish";
    if (!lastSession.newPostcards.length) AUDIO.playSfx("correct");
    renderApp();
    window.scrollTo(0, 0);
  }

  function skillPills(unitId, compact = false) {
    const us = unitState(unitId);
    return `
      <span class="skill-pills ${compact ? "is-compact" : ""}">
        ${SKILL_ORDER.map((skill) => {
          const entry = us.skills[skill];
          const meta = SKILL_META[skill];
          return `<span class="skill-pill ${entry.done ? "is-done" : ""} ${entry.bright ? "is-bright" : ""} ${
            skill === "teach" ? "is-bonus" : ""
          }" title="${meta.name}${entry.done ? (entry.bright ? " · 独立完成" : " · 已送达") : " · 待送达"}" style="--pill-color:${meta.color}">
            ${skill === "teach" ? "★" : meta.short}
          </span>`;
        }).join("")}
      </span>`;
  }

  function renderAudioButton(text, label, options = {}) {
    const slow = Boolean(options.slow);
    const variant = options.variant || "soft";
    const iconName = slow ? "slow" : options.icon || "volume";
    return `<button class="audio-btn audio-btn-${variant} ${options.className || ""}" type="button" data-action="speak" data-speak-text="${esc(
      text
    )}" data-slow="${slow}" aria-label="${slow ? "慢速朗读" : "播放"}：${esc(label)}">${ART.icon(iconName, options.iconSize || 20)}<span>${esc(
      label
    )}</span></button>`;
  }

  function renderHeader(active) {
    const soundOn = state.settings.sound;
    return `
      <header class="site-header">
        <button class="brand" type="button" data-action="go-home" aria-label="回到声芽岛首页">
          ${ART.logoMark()}
          <span class="brand-copy">
            <strong>声芽岛</strong>
            <small>啵啵的声音邮局</small>
          </span>
        </button>
        <nav class="desktop-nav" aria-label="主导航">
          <button class="nav-link ${active === "map" ? "is-active" : ""}" type="button" data-action="go-map">${ART.icon("map", 18)}<span>声音地图</span></button>
          <button class="nav-link ${active === "collection" ? "is-active" : ""}" type="button" data-action="go-collection">${ART.icon("mail", 18)}<span>我的邮局</span></button>
          <button class="nav-link ${active === "parent" ? "is-active" : ""}" type="button" data-action="open-parent">${ART.icon("parent", 18)}<span>家长频道</span></button>
        </nav>
        <div class="header-tools">
          <button class="icon-btn sound-toggle ${soundOn ? "" : "is-muted"}" type="button" data-action="toggle-sound" aria-label="${
            soundOn ? "关闭声音" : "打开声音"
          }" aria-pressed="${soundOn}">${ART.icon(soundOn ? "volume" : "volume", 21)}</button>
          <button class="icon-btn" type="button" data-action="open-settings" aria-label="打开设置">${ART.icon("settings", 21)}</button>
          <button class="profile-chip" type="button" data-action="open-settings" aria-label="编辑小邮差称呼">
            <span class="profile-avatar">${esc(state.avatar)}</span>
            <span>${esc(state.name)}</span>
          </button>
        </div>
      </header>`;
  }

  function renderMobileNav(active) {
    return `
      <nav class="mobile-nav" aria-label="移动端主导航">
        <button class="${active === "map" ? "is-active" : ""}" type="button" data-action="go-map">${ART.icon("map", 21)}<span>声音地图</span></button>
        <button class="${active === "collection" ? "is-active" : ""}" type="button" data-action="go-collection">${ART.icon("mail", 21)}<span>我的邮局</span></button>
        <button class="${active === "parent" ? "is-active" : ""}" type="button" data-action="open-parent">${ART.icon("parent", 21)}<span>家长频道</span></button>
        <button type="button" data-action="open-settings">${ART.icon("settings", 21)}<span>设置</span></button>
      </nav>`;
  }

  function renderHome() {
    const recId = recommendUnitId();
    const recUnit = UNIT_MAP.get(recId);
    const recParent = recUnit.parent;
    const earned = UNITS.filter((unit) => unitState(unit.id).completedAt).length;
    const doneSkills = UNITS.reduce((sum, unit) => sum + totalSkillCount(unit.id), 0);
    const dueCount = getDueItems().length;
    const resumeText =
      doneSkills > 0
        ? `已经点亮 ${earned} 个邮区 · ${doneSkills} 枚声音花瓣${dueCount ? ` · ${dueCount} 封重逢信` : ""}`
        : "从第一封声音信开始，慢慢送也来得及";
    return `
      <div class="page home-page">
        ${renderHeader("home")}
        <main id="main-content" class="home-main">
          <section class="home-hero">
            <div class="hero-visual">
              <div class="hero-visual-frame">
                ${ART.heroScene()}
                <div class="hero-popo-overlay">
                  <button class="popo-poke hero-popo-btn" type="button" data-action="popo-poke" aria-label="摸一摸啵啵">
                    ${ART.popo({ className: "hero-popo-art", label: "啵啵" })}
                  </button>
                  <div class="hero-speech" id="hero-speech">
                    <span class="speech-dot"></span>
                    <span>早上好，${esc(state.name)}！今天也把英语声音送回家吧。</span>
                  </div>
                </div>
              </div>
              <div class="hero-float-note note-one"><strong>听</strong><span>听懂声音</span></div>
              <div class="hero-float-note note-two"><strong>说</strong><span>大胆开口</span></div>
              <div class="hero-float-note note-three"><strong>用</strong><span>真实交流</span></div>
            </div>
            <div class="hero-copy-card">
              <div class="eyebrow"><span class="eyebrow-dot"></span>外研新交际二年级英语 · 12 个声音邮区</div>
              <h1>把英语，<br />变成一封<span class="title-highlight">送得到</span>的声音信。</h1>
              <p class="hero-lead">和啵啵一起听清一个声音、拼好一个词、接好一句话，再把它真正说出来。不是刷题，是完成一件小小的事。</p>
              <div class="hero-tools">
                <span>${ART.icon("ear", 17)} 听音镜</span>
                <span>${ART.icon("stamp", 17)} 拼读邮戳</span>
                <span>${ART.icon("train", 17)} 句子小火车</span>
                <span>${ART.icon("mic", 17)} 开口喇叭</span>
              </div>
              <div class="hero-ctas">
                <button class="btn btn-primary btn-xl" type="button" data-action="start-short">
                  <span class="btn-icon-circle">${ART.icon("send", 22)}</span>
                  <span class="btn-copy"><strong>送一封信 · 5 分钟</strong><small>4 小步完成一个声音任务</small></span>
                  ${ART.icon("arrowRight", 21)}
                </button>
                <button class="btn btn-secondary btn-xl" type="button" data-action="start-long">
                  <span class="btn-icon-circle">${ART.icon("train", 22)}</span>
                  <span class="btn-copy"><strong>开一班邮车 · 15 分钟</strong><small>复习 + 新知识 + 小老师</small></span>
                  ${ART.icon("arrowRight", 21)}
                </button>
              </div>
              <div class="hero-sub-actions">
                <button class="text-link" type="button" data-action="go-map">${ART.icon("map", 18)} 自由逛声音地图</button>
                <span>${esc(resumeText)}</span>
              </div>
              <div class="hero-trust">
                <span>${ART.icon("check", 15)} 无需登录</span>
                <span>${ART.icon("check", 15)} 没有广告</span>
                <span>${ART.icon("check", 15)} 离线可玩</span>
                <span>${ART.icon("check", 15)} 进度只存本机</span>
              </div>
            </div>
          </section>

          <section class="home-promise" aria-label="游戏特色">
            <article class="promise-card promise-coral">
              <div class="promise-icon">${ART.icon("send", 26)}</div>
              <div><span class="promise-kicker">不是刷题，是送信</span><h2>每句话都有真实去处</h2><p>完成听、拼、排句和开口，岛民真的会回应你，邮区也会长出一张明信片。</p></div>
            </article>
            <article class="promise-card promise-mint">
              <div class="promise-icon">${ART.icon("lightbulb", 26)}</div>
              <div><span class="promise-kicker">答错不扣分</span><h2>先给线索，再一起完成</h2><p>没有倒计时、生命值和排行榜。不会时点小灯泡，求助也是聪明邮差的工具。</p></div>
            </article>
            <article class="promise-card promise-gold">
              <div class="promise-icon">${ART.icon("parent", 26)}</div>
              <div><span class="promise-kicker">家长不用会英语</span><h2>每晚只陪 3 分钟</h2><p>每课都有“听—等—夸”话术、一个家庭小任务和一条易错提醒，照着聊就好。</p></div>
            </article>
          </section>

          <section class="home-lower">
            <div class="home-route-card">
              <div class="section-heading">
                <div>
                  <span class="section-kicker">今天的小邮路</span>
                  <h2>啵啵推荐：${recUnit.station}</h2>
                </div>
                <span class="route-unit-chip" style="--chip:${recUnit.accent};--chip-soft:${recUnit.accentSoft}">${recUnit.badge} ${recUnit.volLabel} Unit ${recUnit.number}</span>
              </div>
              <p class="route-summary">${esc(recUnit.summary)}</p>
              <div class="route-scene">${ART.unitScene(recUnit)}</div>
              <div class="route-sentence">
                <span>本课核心声音</span>
                <strong>${esc(recUnit.keySentence.en)}</strong>
                <small>${esc(recUnit.keySentence.zh)}</small>
              </div>
              <div class="route-actions">
                <button class="btn btn-primary" type="button" data-action="start-short">${ART.icon("send", 19)} 开始 5 分钟送信</button>
                <button class="btn btn-ghost" type="button" data-action="open-unit" data-unit="${recUnit.id}">看看这一课</button>
              </div>
            </div>
            <aside class="parent-teaser">
              <div class="parent-teaser-top">
                <span class="mini-label">${ART.icon("parent", 17)} 今晚 3 分钟</span>
                <span class="tiny-badge">家长可以直接看</span>
              </div>
              <h2>只聊一句，也很有用</h2>
              <div class="teaser-target">${esc(recParent.target)}</div>
              <p>${esc(recParent.tonight)}</p>
              <button class="btn btn-cream" type="button" data-action="open-parent-quick" data-unit="${recUnit.id}">${ART.icon("book", 18)} 打开今晚陪玩卡</button>
            </aside>
          </section>

          <section class="edition-note">
            <div class="edition-note-icon">${ART.icon("book", 22)}</div>
            <p>${esc(DATA.versionNote)}</p>
          </section>
        </main>
        ${renderMobileNav("home")}
      </div>`;
  }

  function renderUnitNode(unit, index) {
    const pos = NODE_POSITIONS[index];
    const status = unitStatus(unit.id);
    const rec = recommendUnitId() === unit.id;
    const coreDone = coreDoneCount(unit.id);
    const teachDone = unitState(unit.id).skills.teach.done;
    const statusLabel = status === "full" ? "满花" : status === "done" ? "已送达" : status === "doing" ? `${coreDone}/4` : "新包裹";
    return `
      <button class="map-node status-${status} ${rec ? "is-recommended" : ""}" type="button"
        style="--x:${pos[0]}%;--y:${pos[1]}%;--node-accent:${unit.accent};--node-soft:${unit.accentSoft}"
        data-action="open-unit" data-unit="${unit.id}"
        aria-label="${unit.station}，${unit.titleZh}，${statusLabel}${rec ? "，今日推荐" : ""}">
        ${rec ? '<span class="node-recommend">今日推荐</span>' : ""}
        <span class="node-head">
          <span class="node-index">${unit.vol === "2A" ? "上" : "下"}·${unit.number}</span>
          <span class="node-badge">${unit.badge}</span>
        </span>
        <strong class="node-station">${unit.station}</strong>
        <span class="node-subtitle">${unit.titleZh}</span>
        <span class="node-bottom">
          <span class="node-petals" aria-hidden="true">
            ${CORE_SKILLS.map((skill) => `<i class="${unitState(unit.id).skills[skill].done ? "is-done" : ""} ${
              unitState(unit.id).skills[skill].bright ? "is-bright" : ""
            }"></i>`).join("")}
            <b class="${teachDone ? "is-done" : ""}">★</b>
          </span>
          <span class="node-status">${statusLabel}</span>
        </span>
      </button>`;
  }

  function renderMap() {
    const recId = recommendUnitId();
    const recUnit = UNIT_MAP.get(recId);
    const due = getDueItems();
    const completed = UNITS.filter((unit) => unitState(unit.id).completedAt).length;
    const full = UNITS.filter((unit) => unitState(unit.id).fullBloomAt).length;
    return `
      <div class="page map-page">
        ${renderHeader("map")}
        <main id="main-content" class="page-shell map-shell">
          <section class="page-heading-row">
            <div>
              <span class="section-kicker">12 个主题邮区 · 48 枚核心花瓣 + 12 枚满花星</span>
              <h1>声音地图</h1>
              <p>每完成一个邮区，就点亮一朵声芽花，并把它的声音明信片收进“我的邮局”。</p>
            </div>
            <div class="map-stats">
              <div><strong>${completed}<small>/12</small></strong><span>已送达邮区</span></div>
              <div><strong>${full}<small>/12</small></strong><span>满花邮区</span></div>
              <div><strong>${due.length}</strong><span>待重逢</span></div>
            </div>
          </section>

          <section class="map-route-banner">
            <div class="route-banner-copy">
              <span class="mini-label">${due.length ? "先收重逢信" : "今天推荐从这里出发"}</span>
              <h2>${due.length ? `${due.length} 个声音在等你重逢` : `${recUnit.badge} ${recUnit.station} · ${recUnit.titleZh}`}</h2>
              <p>${due.length ? "换一种玩法再见一次，记忆会更牢；也可以继续探索新邮区。" : esc(recUnit.summary)}</p>
            </div>
            <div class="route-banner-actions">
              ${
                due.length
                  ? `<button class="btn btn-secondary" type="button" data-action="start-review">${ART.icon("shuffle", 18)} 收重逢信</button>`
                  : ""
              }
              <button class="btn btn-primary" type="button" data-action="start-short">${ART.icon("send", 18)} 送一封信 · 5分钟</button>
              <button class="btn btn-cream" type="button" data-action="start-long">${ART.icon("train", 18)} 开邮车 · 15分钟</button>
            </div>
          </section>

          <section class="map-board-wrap" aria-label="声音地图：外研新交际二年级上下册十二个邮区">
            <div class="map-board">
              ${ART.mapBackdrop()}
              <span class="map-volume-ribbon ribbon-a">二年级上册 · 6 站</span>
              <span class="map-volume-ribbon ribbon-b">二年级下册 · 6 站</span>
              ${UNITS.map((unit, index) => renderUnitNode(unit, index)).join("")}
            </div>
            <div class="map-legend">
              <span><i class="legend-dot done"></i>已送达</span>
              <span><i class="legend-dot bright"></i>独立完成</span>
              <span><i class="legend-star">★</i>完成“小老师”后满花</span>
              <span class="legend-tip">${ART.icon("lightbulb", 16)} 任意邮区都可以自由重玩</span>
            </div>
          </section>

          <section class="map-mobile-list">
            ${UNITS.map((unit, index) => renderUnitNode(unit, index)).join("")}
          </section>
        </main>
        ${renderMobileNav("map")}
      </div>`;
  }

  function renderCollection() {
    const earned = UNITS.filter((unit) => unitState(unit.id).completedAt);
    const full = UNITS.filter((unit) => unitState(unit.id).fullBloomAt);
    return `
      <div class="page collection-page">
        ${renderHeader("collection")}
        <main id="main-content" class="page-shell">
          <section class="page-heading-row">
            <div>
              <span class="section-kicker">${esc(state.avatar)} ${esc(state.name)} 的收藏墙</span>
              <h1>我的邮局</h1>
              <p>每送完一个邮区的四个核心声音任务，就会飞来一张原创声音明信片。完成“小老师”，还会盖上金色满花星。</p>
            </div>
            <div class="collection-progress-card">
              <div class="progress-ring" style="--p:${Math.round((earned.length / UNITS.length) * 360)}deg">
                <span><strong>${earned.length}</strong><small>/12</small></span>
              </div>
              <div><strong>明信片收藏</strong><span>满花邮区 ${full.length} 个</span></div>
            </div>
          </section>

          ${
            earned.length === 0
              ? `<section class="empty-collection">
                  <div class="empty-popo">${ART.popo({ mood: "happy", className: "empty-popo-art" })}</div>
                  <div>
                    <span class="mini-label">收藏墙还在等第一封信</span>
                    <h2>先送完一个 5 分钟小邮路吧</h2>
                    <p>四枚核心声音花瓣亮起时，第一张明信片就会从邮局窗口飞出来。</p>
                    <button class="btn btn-primary" type="button" data-action="start-short">${ART.icon("send", 18)} 现在去送一封信</button>
                  </div>
                </section>`
              : ""
          }

          <section class="postcard-grid">
            ${UNITS.map((unit, index) => {
              const us = unitState(unit.id);
              const unlocked = Boolean(us.completedAt);
              const bloom = Boolean(us.fullBloomAt);
              if (!unlocked) {
                return `
                  <button class="postcard-slot is-locked" type="button" data-action="open-unit" data-unit="${unit.id}" aria-label="第 ${unit.number} 张明信片尚未解锁，去${unit.station}">
                    <span class="locked-stamp">${ART.icon("lock", 24)}</span>
                    <span class="locked-index">${unit.vol === "2A" ? "上册" : "下册"} · 第 ${unit.number} 站</span>
                    <strong>${unit.station}</strong>
                    <small>${unit.titleZh}</small>
                    <span class="locked-cta">去完成这个邮区 ${ART.icon("arrowRight", 16)}</span>
                  </button>`;
            }
              return `
                <button class="postcard-slot is-unlocked ${bloom ? "is-bloom" : ""}" type="button"
                  style="--card-accent:${unit.accent};--card-soft:${unit.accentSoft}"
                  data-action="open-postcard" data-unit="${unit.id}"
                  aria-label="打开${unit.station}声音明信片">
                  <span class="postcard-mini-art">${ART.postcardArt(unit)}</span>
                  <span class="postcard-mini-content">
                    <span class="postcard-meta"><i>${unit.badge} ${unit.volLabel} · Unit ${unit.number}</i><b>${bloom ? "★ 满花" : "已送达"}</b></span>
                    <strong>${unit.station}</strong>
                    <span class="postcard-quote">${esc(unit.keySentence.en)}</span>
                    <small>${formatDate(us.postcardDate)} 收进收藏墙</small>
                  </span>
                </button>`;
            }).join("")}
          </section>
        </main>
        ${renderMobileNav("collection")}
      </div>`;
  }

  function renderFinish() {
    if (!lastSession) return renderHome();
    const completedResults = lastSession.results || [];
    const newPostcards = lastSession.newPostcards || [];
    const lastResult = completedResults[completedResults.length - 1];
    const lastUnit = lastResult ? UNIT_MAP.get(lastResult.unitId) : UNIT_MAP.get("u1");
    const primaryNew = newPostcards.length ? UNIT_MAP.get(newPostcards[0]) : null;
    const independent = completedResults.filter((item) => item.firstTry).length;
    const minutes = Math.max(1, Math.round(lastSession.durationSec / 60));
    const title = primaryNew
      ? `「${primaryNew.station}」点亮啦！`
      : lastSession.type === "single"
        ? "这一小步，顺利送到啦！"
        : lastSession.type === "review"
          ? "重逢的声音，准确送到啦！"
          : lastSession.type === "long"
            ? "这一班邮车，顺利到站！"
            : "这一封声音信，准确送到啦！";
    const subtitle = primaryNew
      ? `四枚核心声音花瓣已经亮起，${primaryNew.stampReward.name}的明信片飞进了“我的邮局”。`
      : lastSession.type === "single"
        ? `这一步已经装进${lastUnit.station}的声音包裹，下一次会以新的方式再见面。`
        : "每一次听清、拼好、接完整、说出口，都会让岛上的声音更清楚一点。";
    return `
      <div class="page finish-page" style="--finish-accent:${lastUnit.accent};--finish-soft:${lastUnit.accentSoft}">
        <header class="finish-header">
          <button class="brand" type="button" data-action="go-home" aria-label="回到声芽岛首页">
            ${ART.logoMark()}
            <span class="brand-copy"><strong>声芽岛</strong><small>啵啵的声音邮局</small></span>
          </button>
          <button class="icon-btn sound-toggle" type="button" data-action="toggle-sound" aria-label="切换声音">${ART.icon("volume", 21)}</button>
        </header>
        <main id="main-content" class="finish-main">
          <section class="finish-visual">
            <div class="finish-glow"></div>
            <div class="finish-popo">${ART.popo({ mood: "cheer", className: "finish-popo-art" })}</div>
            <div class="finish-flower" style="--flower:${lastUnit.accent}">
              <span class="petal p1"></span><span class="petal p2"></span><span class="petal p3"></span><span class="petal p4"></span>
              <span class="flower-center">${lastUnit.badge}</span>
              <span class="flower-stem"></span><span class="flower-leaf l1"></span><span class="flower-leaf l2"></span>
            </div>
            <div class="finish-bubble">
              <strong>啵啵说：</strong>
              <span>${independent === completedResults.length ? "你每一步都认真听、认真想，声音已经稳稳送到啦！" : "你愿意求助、愿意再试，这就是最棒的小邮差本领！"}</span>
            </div>
          </section>
          <section class="finish-card">
            <span class="section-kicker">${lastSession.title}</span>
            <h1>${title}</h1>
            <p class="finish-subtitle">${subtitle}</p>
            <div class="finish-stats">
              <div><strong>${completedResults.length}</strong><span>完成声音任务</span></div>
              <div><strong>${independent}</strong><span>独立完成</span></div>
              <div><strong>${minutes}</strong><span>分钟专注送达</span></div>
            </div>
            ${
              primaryNew
                ? `<button class="finish-postcard-preview" type="button" data-action="open-postcard" data-unit="${primaryNew.id}">
                    <span class="finish-postcard-art">${ART.postcardArt(primaryNew)}</span>
                    <span class="finish-postcard-copy">
                      <small>新明信片已收进“我的邮局”</small>
                      <strong>${primaryNew.stampReward.emoji} ${primaryNew.stampReward.name}</strong>
                      <span>${esc(primaryNew.keySentence.en)}</span>
                    </span>
                    ${ART.icon("arrowRight", 20)}
                  </button>`
                : `<div class="finish-sentence-card">
                    <small>本次送到的一句话</small>
                    <strong>${esc(lastUnit.keySentence.en)}</strong>
                    <span>${esc(lastUnit.keySentence.zh)}</span>
                  </div>`
            }
            <div class="finish-unit-progress">
              <div><strong>${lastUnit.station}</strong><span>${coreDoneCount(lastUnit.id)}/4 核心花瓣 · ${
                unitState(lastUnit.id).fullBloomAt
                  ? "★ 已满花"
                  : unitState(lastUnit.id).skills.teach.done
                    ? "★ 小老师已点亮 · 待完成核心"
                    : "还差小老师满花"
              }</span></div>
              ${skillPills(lastUnit.id)}
            </div>
            <div class="finish-actions">
              ${
                primaryNew
                  ? `<button class="btn btn-primary btn-lg" type="button" data-action="open-postcard" data-unit="${primaryNew.id}">${ART.icon("mail", 19)} 打开声音明信片</button>`
                  : `<button class="btn btn-primary btn-lg" type="button" data-action="start-short">${ART.icon("send", 19)} 再送一封信</button>`
              }
              <button class="btn btn-secondary btn-lg" type="button" data-action="go-map">${ART.icon("map", 19)} 回声音地图</button>
              <button class="btn btn-ghost btn-lg" type="button" data-action="open-parent">${ART.icon("parent", 19)} 给爸爸妈妈看</button>
            </div>
            <div class="finish-footnote">
              <button class="text-link" type="button" data-action="start-unit" data-unit="${lastUnit.id}">${ART.icon("reset", 17)} 再练一遍这个邮区</button>
              <span>不赶时间，今天先长到这里也很好。</span>
            </div>
          </section>
        </main>
      </div>`;
  }

  function getBubbleInfo() {
    if (!activity) return { text: "", mood: "happy" };
    if (activity.bubbleOverride) {
      return { text: activity.bubbleOverride.text, mood: activity.bubbleOverride.mood || "happy" };
    }
    if (activity.feedback) {
      return {
        text: activity.feedback.type === "correct" ? PRAISE_LINES[Math.floor(Math.random() * PRAISE_LINES.length)] : "我们一起再试一次。",
        mood: "cheer"
      };
    }
    if (activity.step.mode === "review") {
      return { text: "这是一封重逢信。换一种玩法再见一次，看看声音还认不认识你。", mood: "happy" };
    }
    const defaults = {
      listen: "先听声音，再看图。啵啵相信你的小耳朵。",
      stamp: "把声音小块按顺序拼起来，给单词盖个邮戳。",
      train: "把词块接成一辆句子小火车，从开头慢慢接。",
      speak: "轮到你开口啦！先说给啵啵听，再大声送出这句话。",
      teach: "啵啵偶尔也会说错，今天换你来当小老师。"
    };
    return { text: defaults[activity.skill] || "慢慢来，啵啵陪着你。", mood: "happy" };
  }

  function renderRouteDots() {
    return `
      <div class="route-dots" aria-label="本次邮路进度">
        ${session.steps.map((step, index) => {
          const unit = UNIT_MAP.get(step.unitId);
          const stateClass = index < session.index ? "is-done" : index === session.index ? "is-current" : "";
          return `<span class="route-dot ${stateClass}" style="--dot-color:${unit.accent}" title="${unit.station} · ${SKILL_META[step.skill].name}">
            <i></i><small>${unit.badge}</small>
          </span>`;
        }).join("")}
      </div>`;
  }

  function renderGame() {
    if (!session || !activity) return renderMap();
    const unit = activity.unit;
    const bubble = getBubbleInfo();
    const stepNo = session.index + 1;
    const total = session.steps.length;
    const modeLabel =
      activity.step.mode === "review" ? "重逢" : activity.step.mode === "preview" ? "预告" : "新信";
    const companionStory =
      activity.step.mode === "review"
        ? "这次不是重新考试，而是换一种方式再见一次。"
        : unit.story.need;
    return `
      <div class="page game-page" style="--unit-accent:${unit.accent};--unit-soft:${unit.accentSoft}">
        <header class="game-header">
          <button class="icon-btn game-back-btn" type="button" data-action="game-exit" aria-label="先回声音地图">${ART.icon("arrowLeft", 22)}</button>
          <div class="game-title-block">
            <span>${unit.volLabel} · Unit ${unit.number} · ${unit.station}</span>
            <strong>${session.title}</strong>
          </div>
          <div class="game-header-tools">
            <span class="step-count">第 ${stepNo} / ${total} 站</span>
            <button class="icon-btn sound-toggle ${state.settings.sound ? "" : "is-muted"}" type="button" data-action="toggle-sound" aria-label="${
              state.settings.sound ? "关闭声音" : "打开声音"
            }">${ART.icon("volume", 21)}</button>
          </div>
        </header>

        <div class="game-route-wrap">
          <span class="route-label">${modeLabel}邮路</span>
          ${renderRouteDots()}
        </div>

        <main id="main-content" class="game-layout">
          <aside class="companion-panel" aria-label="啵啵和当前任务">
            <div class="companion-card">
              <button class="popo-poke companion-popo" type="button" data-action="popo-poke" aria-label="和啵啵互动">
                ${ART.popo({ mood: bubble.mood, className: "companion-popo-art" })}
              </button>
              <div class="companion-name-row"><strong>啵啵</strong><span>你的声音搭档</span></div>
              <div class="companion-bubble" id="companion-bubble">
                <span class="speech-dot"></span>
                <p>${esc(bubble.text)}</p>
              </div>
            </div>
            <div class="story-note">
              <div class="story-illustration">${ART.unitScene(unit)}</div>
              <span class="story-sender">${unit.story.emoji} ${esc(unit.story.sender)}</span>
              <p>${esc(companionStory)}</p>
            </div>
            <div class="companion-actions">
              <button class="side-link" type="button" data-action="open-parent-quick" data-unit="${unit.id}">${ART.icon("book", 17)} 家长锦囊</button>
              <span class="gentle-note">${ART.icon("clock", 16)} 不计时 · 不扣分</span>
            </div>
          </aside>

          <section class="activity-card" aria-labelledby="activity-title">
            <div class="activity-card-head">
              <div class="activity-tags">
                <span class="skill-tag" style="--tag:${SKILL_META[activity.skill].color}">
                  ${ART.icon(SKILL_META[activity.skill].icon, 17)} ${SKILL_META[activity.skill].name}
                </span>
                <span class="mode-tag">${modeLabel}</span>
              </div>
              <button class="mini-audio-hint" type="button" data-action="speak" data-speak-text="${esc(unit.englishTitle)}" data-slow="false" aria-label="听单元英文标题">
                ${ART.icon("volume", 16)} ${esc(unit.englishTitle)}
              </button>
            </div>
            <div id="activity-body" class="activity-body">${renderSkillBody()}</div>
            <div class="activity-bottom-bar">
              <button class="btn btn-hint" type="button" data-action="hint" ${activity.solved ? "disabled" : ""}>
                ${ART.icon("lightbulb", 18)} 给我一点线索 ${activity.hintLevel ? `<small>${activity.hintLevel}/2</small>` : ""}
              </button>
              <span>求助不是失败，是聪明邮差的工具。</span>
            </div>
          </section>
        </main>
      </div>`;
  }

  function renderFeedbackPanel(buttonLabel) {
    if (!activity || !activity.feedback) return "";
    const feedback = activity.feedback;
    return `
      <div class="feedback-panel is-${feedback.type}" role="status" aria-live="polite">
        <span class="feedback-icon">${ART.icon(feedback.type === "correct" ? "check" : "lightbulb", 25)}</span>
        <div class="feedback-copy">
          <strong>${esc(feedback.title)}</strong>
          <p>${esc(feedback.detail)}</p>
        </div>
        <button class="btn btn-primary feedback-next" type="button" data-action="continue-step">
          ${esc(buttonLabel)} ${ART.icon("arrowRight", 18)}
        </button>
      </div>`;
  }

  function renderSkillBody() {
    if (activity.skill === "listen") return renderListenActivity();
    if (activity.skill === "stamp") return renderStampActivity();
    if (activity.skill === "train") return renderTrainActivity();
    if (activity.skill === "speak") return renderSpeakActivity();
    return renderTeachActivity();
  }

  function renderListenActivity() {
    const sub = activity.subtasks[activity.subIndex];
    const isWord = sub.kind === "word";
    const disabled = activity.disabledListen || [];
    const showEnglish = Boolean(activity.feedback || activity.reveal);
    const title = isWord ? "听一听，找到声音包裹" : "这句话是什么意思？";
    const subtitle = isWord
      ? "点开声音，先听一遍；需要时再慢一点。"
      : "听整句话，再选出它真正想说的意思。";
    return `
      <div class="activity-heading-row">
        <div>
          <span class="activity-kicker">${isWord ? "线索 1 · 单词听辨" : "线索 2 · 整句理解"}</span>
          <h1 id="activity-title">${title}</h1>
          <p>${subtitle}</p>
        </div>
        <span class="activity-count">${activity.subIndex + 1}<small>/2</small></span>
      </div>

      <div class="listen-stage ${isWord ? "is-word" : "is-sentence"}">
        <div class="sound-player">
          <button class="sound-orb" type="button" data-action="speak" data-speak-text="${esc(sub.audio)}" data-slow="false" aria-label="播放声音">
            <span class="sound-ring r1"></span><span class="sound-ring r2"></span>
            ${ART.icon("volume", 36)}
          </button>
          <div class="sound-player-copy">
            <strong>${activity.feedback ? esc(sub.audio) : "点一下，听声音"}</strong>
            <span>${activity.feedback ? "再听一遍也可以" : "啵啵把声音包在信里送来啦"}</span>
          </div>
          ${renderAudioButton(sub.audio, "慢一点", { slow: true, variant: "outline", icon: "slow" })}
        </div>
      </div>

      <div class="choice-grid ${isWord ? "choice-grid-visual" : "choice-grid-text"}">
        ${sub.options.map((option, index) => {
          const isCorrect = option.correct;
          const isWrong = disabled.includes(index);
          const isCorrectShown = Boolean(activity.feedback && isCorrect);
          const isHinted = Boolean(activity.reveal && isCorrect && !activity.feedback);
          const classes = [
            "choice-card",
            isCorrectShown ? "is-correct" : "",
            isWrong ? "is-wrong" : "",
            isHinted ? "is-hinted" : "",
            activity.feedback && !isCorrect ? "is-dimmed" : ""
          ].join(" ");
          if (isWord) {
            return `
              <button class="${classes}" type="button" data-action="choose-listen" data-index="${index}"
                ${activity.feedback || isWrong ? "disabled" : ""}
                aria-label="${showEnglish ? `${option.en}，${option.zh}` : "一个声音包裹选项"}">
                <span class="choice-emoji">${option.emoji}</span>
                <span class="choice-label">${showEnglish ? esc(option.en) : "声音包裹"}</span>
                <small>${isWrong ? "再听一听" : showEnglish ? esc(option.zh) : "点我选它"}</small>
                ${isCorrectShown ? `<i class="choice-mark">${ART.icon("check", 18)}</i>` : ""}
                ${isWrong ? `<i class="choice-mark wrong">${ART.icon("close", 17)}</i>` : ""}
              </button>`;
          }
          return `
            <button class="${classes}" type="button" data-action="choose-listen" data-index="${index}"
              ${activity.feedback || isWrong ? "disabled" : ""}>
              <span class="choice-text-zh">${esc(option.zh)}</span>
              ${showEnglish && option.en ? `<span class="choice-text-en">${esc(option.en)}</span>` : `<span class="choice-text-en muted">听整句再选</span>`}
              ${isCorrectShown ? `<i class="choice-mark">${ART.icon("check", 18)}</i>` : ""}
              ${isWrong ? `<i class="choice-mark wrong">${ART.icon("close", 17)}</i>` : ""}
            </button>`;
        }).join("")}
      </div>
      ${renderFeedbackPanel(activity.subIndex === 0 ? "听下一段" : "装进邮包")}
    `;
  }

  function renderStampActivity() {
    const target = activity.target;
    const selectedCount = activity.selectedChunks.length;
    const usedIndexes = new Set(activity.selectedChunks.map((chunk) => chunk.index));
    const nextText = target.chunks[selectedCount];
    return `
      <div class="activity-heading-row">
        <div>
          <span class="activity-kicker">拼读邮戳 · 字母与词块节奏</span>
          <h1 id="activity-title">把声音拼成一个词</h1>
          <p>先听一听，再按顺序点声音块；拼好后亲手盖上邮戳。</p>
        </div>
        <span class="activity-count">${selectedCount}<small>/${target.chunks.length}</small></span>
      </div>

      <div class="stamp-scene">
        <div class="stamp-picture">
          <span>${target.emoji}</span>
          <strong>${esc(target.zh)}</strong>
        </div>
        <div class="stamp-audio">
          ${renderAudioButton(target.word, "听一听", { variant: "primary", icon: "volume" })}
          ${renderAudioButton(target.word, "慢一点", { slow: true, variant: "outline", icon: "slow" })}
          <small>${activity.solved ? "单词已经拼好并盖好邮戳啦" : "不用背字母名，先找声音的顺序"}</small>
        </div>
      </div>

      <div class="word-slots" aria-label="拼读结果">
        ${target.chunks.map((chunk, index) => {
          const filled = activity.selectedChunks[index];
          return `<span class="word-slot ${filled ? "is-filled" : ""} ${activity.solved ? "is-stamped" : ""}">
            ${filled ? esc(filled.text) : "&nbsp;"}
          </span>${index < target.chunks.length - 1 ? `<span class="slot-plus">+</span>` : ""}`;
        }).join("")}
        <span class="slot-equal">=</span>
        <span class="word-result ${activity.solved ? "is-visible" : ""}">${esc(target.word)}</span>
      </div>

      ${
        activity.solved
          ? `<div class="stamp-approved"><span>${ART.icon("stamp", 28)}</span><strong>声音邮戳已盖好</strong><small>${target.chunks.join(" · ")}</small></div>`
          : activity.stage === "ready"
            ? `<button class="stamp-action-btn" type="button" data-action="stamp-word">${ART.icon("stamp", 30)}<span><strong>盖下拼读邮戳</strong><small>拼好啦，盖章送达</small></span></button>`
            : `<div class="chunk-bank" aria-label="声音块">
                ${activity.shuffledChunks.map((chunk, index) => {
                  const used = usedIndexes.has(chunk.index);
                  const hinted = activity.reveal && chunk.text === nextText && !used;
                  return `<button class="chunk-btn ${used ? "is-used" : ""} ${hinted ? "is-hinted" : ""}" type="button"
                    data-action="choose-chunk" data-index="${index}" ${used || activity.stage === "ready" ? "disabled" : ""}>
                    ${esc(chunk.text)}
                  </button>`;
                }).join("")}
              </div>`
      }
      ${renderFeedbackPanel("装进邮包")}
    `;
  }

  function renderTrainActivity() {
    const target = activity.target;
    const selectedCount = activity.selectedTokens.length;
    const usedIndexes = new Set(activity.selectedTokens.map((token) => token.index));
    const nextText = activity.targetTokens[selectedCount] ? activity.targetTokens[selectedCount].text : "";
    return `
      <div class="activity-heading-row">
        <div>
          <span class="activity-kicker">句子小火车 · 语序与完整表达</span>
          <h1 id="activity-title">把词块接成一句话</h1>
          <p>先看中文意思，也可以听整句示范，再从开头一节节接好。</p>
        </div>
        <span class="activity-count">${selectedCount}<small>/${activity.targetTokens.length}</small></span>
      </div>

      <div class="train-prompt-row">
        <div class="train-meaning">
          <span>这辆小火车要送的意思</span>
          <strong>${esc(target.zh)}</strong>
        </div>
        ${renderAudioButton(target.en, "听整句示范", { variant: "outline", icon: "volume" })}
      </div>

      <div class="train-scene ${activity.solved ? "is-moving" : ""}">
        <div class="train-engine" style="--engine:${activity.unit.accent}">
          <span class="engine-badge">${activity.unit.badge}</span>
          <span class="engine-face"><i></i><i></i><b></b></span>
          <span class="engine-wheel"></span><span class="engine-wheel"></span>
        </div>
        <div class="train-couplings"></div>
        <div class="train-carriages">
          ${activity.targetTokens.map((token, index) => {
            const selected = activity.selectedTokens[index];
            return `<span class="train-carriage ${selected ? "is-filled" : ""}">
              <b>${selected ? esc(selected.text) : index + 1}</b>
              <i></i><i></i>
            </span>`;
          }).join("")}
        </div>
        <div class="train-rail"></div>
      </div>

      ${
        activity.solved
          ? `<div class="solved-sentence"><small>完整句子</small><strong>${esc(target.en)}</strong></div>`
          : `<div class="token-bank" aria-label="可选择的词块">
              ${activity.shuffledTokens.map((token, index) => {
                const used = usedIndexes.has(token.index);
                const hinted = activity.reveal && token.text === nextText && !used;
                return `<button class="token-btn ${used ? "is-used" : ""} ${hinted ? "is-hinted" : ""}" type="button"
                  data-action="choose-token" data-index="${index}" ${used ? "disabled" : ""}>
                  ${esc(token.text)}
                </button>`;
              }).join("")}
            </div>`
      }
      ${renderFeedbackPanel("装进邮包")}
    `;
  }

  function renderSpeakActivity() {
    const rp = activity.unit.roleplay;
    const partner = `
      <div class="role-scene">
        <div class="role-avatar">${rp.speakerEmoji}</div>
        <div class="role-bubble">
          <span class="role-name">${esc(rp.speaker)}</span>
          <strong>${esc(rp.prompt)}</strong>
          <small>${esc(rp.promptZh)}</small>
        </div>
        <div class="role-audio-buttons">
          ${renderAudioButton(rp.prompt, "听问题", { variant: "outline", icon: "volume" })}
          ${renderAudioButton(rp.prompt, "慢一点", { slow: true, variant: "ghost", icon: "slow" })}
        </div>
      </div>`;
    if (activity.phase === "choose") {
      const disabled = activity.disabledReplies || [];
      return `
        <div class="activity-heading-row">
          <div>
            <span class="activity-kicker">开口喇叭 · 第一步：选对回应</span>
            <h1 id="activity-title">轮到我来回应啦</h1>
            <p>${esc(rp.scene)}</p>
          </div>
          <span class="activity-count">1<small>/2</small></span>
        </div>
        ${partner}
        <div class="choice-grid reply-grid">
          ${activity.options.map((option, index) => {
            const disabledOption = disabled.includes(index);
            const hinted = activity.reveal && option.correct;
            return `<button class="choice-card reply-card ${disabledOption ? "is-wrong" : ""} ${hinted ? "is-hinted" : ""}" type="button"
              data-action="choose-reply" data-index="${index}" ${disabledOption ? "disabled" : ""}>
              <span class="reply-speaker">${ART.icon("mic", 19)}</span>
              <span class="reply-copy"><strong>${esc(option.en)}</strong><small>${esc(option.zh)}</small></span>
              ${disabledOption ? `<i class="choice-mark wrong">${ART.icon("close", 17)}</i>` : ""}
            </button>`;
          }).join("")}
        </div>
      `;
    }
    return `
      <div class="activity-heading-row">
        <div>
          <span class="activity-kicker">开口喇叭 · 第二步：大声送出去</span>
          <h1 id="activity-title">轮到我来说</h1>
          <p>先听示范，再点录音或直接大声说。没有麦克风也完全可以。</p>
        </div>
        <span class="activity-count">2<small>/2</small></span>
      </div>
      ${partner}
      <div class="speak-model-card">
        <div class="speak-model-head">
          <span class="mini-label">${ART.icon("volume", 16)} 示范声音</span>
          <span class="model-role">${activity.unit.story.emoji} 小小声音邮差</span>
        </div>
        <strong>${esc(rp.model)}</strong>
        <span>${esc(rp.modelZh)}</span>
        <div class="speak-model-actions">
          ${renderAudioButton(rp.model, "听示范", { variant: "primary", icon: "volume" })}
          ${renderAudioButton(rp.model, "慢一点", { slow: true, variant: "outline", icon: "slow" })}
        </div>
      </div>
      <div class="record-studio ${activity.recording ? "is-recording" : ""}">
        ${
          activity.recording
            ? `<div class="record-live">
                <span class="record-pulse">${ART.icon("mic", 27)}</span>
                <div><strong>正在录下你的声音</strong><span>慢慢说，最多 30 秒</span></div>
                <b data-record-time>00:00</b>
                <button class="btn btn-danger-soft" type="button" data-action="stop-record">${ART.icon("stop", 17)} 录好了</button>
              </div>`
            : activity.recordingUrl
              ? `<div class="record-result">
                  <div class="record-result-head"><span class="record-ok">${ART.icon("check", 20)}</span><div><strong>录好啦，听听自己的声音</strong><span>录音只在当前页面里，不会上传，也不会保存。</span></div></div>
                  <audio controls src="${activity.recordingUrl}"></audio>
                  <div class="record-result-actions">
                    <button class="btn btn-cream btn-sm" type="button" data-action="start-record">${ART.icon("record", 16)} 再录一次</button>
                    <button class="btn btn-ghost btn-sm" type="button" data-action="play-record">${ART.icon("play", 16)} 播放我的声音</button>
                  </div>
                </div>`
              : `<div class="record-idle">
                  <div class="record-mic-art">${ART.icon("mic", 31)}</div>
                  <div><strong>${activity.recordUnsupported ? "直接大声说吧" : "想听听自己说得怎么样吗？"}</strong><span>${
                    activity.recordUnsupported ? "录音不可用，点“我说清楚啦”一样可以送达。" : "录音完全可选，只保留在本次页面，不上传、不保存。"
                  }</span></div>
                  ${
                    activity.recordUnsupported
                      ? ""
                      : `<button class="btn btn-cream btn-sm" type="button" data-action="start-record">${ART.icon("record", 16)} 录下我的声音</button>`
                  }
                </div>`
        }
      </div>
      ${
        activity.solved
          ? renderFeedbackPanel("装进邮包")
          : `<div class="self-check-row">
              <button class="btn btn-secondary btn-lg" type="button" data-action="self-again">${ART.icon("volume", 19)} 我想再说一次</button>
              <button class="btn btn-primary btn-lg" type="button" data-action="self-clear">${ART.icon("check", 19)} 我说清楚啦</button>
            </div>
            <p class="self-check-note">没有语音评分，也没有“说得不好”。你愿意开口，就已经完成最重要的一步。</p>`
      }
    `;
  }

  function renderTeachActivity() {
    const teach = activity.unit.teach;
    if (activity.phase === "sentence") {
      const disabled = activity.disabledTeachSentences || [];
      return `
        <div class="activity-heading-row">
          <div>
            <span class="activity-kicker">小老师 · 第一步：找到更自然的句子</span>
            <h1 id="activity-title">啵啵这句话怪怪的</h1>
            <p>${esc(teach.prompt)}</p>
          </div>
          <span class="activity-count">1<small>/2</small></span>
        </div>
        <div class="teacher-popo-row">
          <div class="teacher-popo-bubble">
            <span class="teacher-label">啵啵说：</span>
            <strong>${esc(teach.wrong)}</strong>
            <button class="tiny-play" type="button" data-action="speak" data-speak-text="${esc(teach.wrong)}" data-slow="false" aria-label="听啵啵说的错句">
              ${ART.icon("volume", 16)} 听听哪里怪
            </button>
          </div>
          <div class="teacher-badge">${ART.icon("spark", 24)}<span>今天你是小老师</span></div>
        </div>
        <div class="choice-grid teacher-grid">
          ${activity.sentenceOptions.map((option, index) => {
            const disabledOption = disabled.includes(index);
            const hinted = activity.reveal && option.correct;
            return `<button class="choice-card sentence-option ${disabledOption ? "is-wrong" : ""} ${hinted ? "is-hinted" : ""}" type="button"
              data-action="choose-teach-sentence" data-index="${index}" ${disabledOption ? "disabled" : ""}>
              <span class="option-letter">${index === 0 ? "A" : "B"}</span>
              <strong>${esc(option.text)}</strong>
              ${disabledOption ? `<i class="choice-mark wrong">${ART.icon("close", 17)}</i>` : ""}
            </button>`;
          }).join("")}
        </div>
      `;
    }
    const disabledReasons = activity.disabledTeachReasons || [];
    return `
      <div class="activity-heading-row">
        <div>
          <span class="activity-kicker">小老师 · 第二步：说出为什么</span>
          <h1 id="activity-title">为什么这样说更自然？</h1>
          <p>会改一句，还能说出理由，你就真的学会啦。</p>
        </div>
        <span class="activity-count">2<small>/2</small></span>
      </div>
      <div class="fixed-sentence">
        <span>修好的句子</span>
        <strong>${esc(teach.right)}</strong>
        ${renderAudioButton(teach.right, "听正确句子", { variant: "outline", icon: "volume" })}
      </div>
      <div class="choice-grid reason-grid">
        ${activity.reasonOptions.map((option, index) => {
          const disabledOption = disabledReasons.includes(index);
          const hinted = activity.reveal && option.correct;
          return `<button class="choice-card reason-option ${disabledOption ? "is-wrong" : ""} ${hinted ? "is-hinted" : ""}" type="button"
            data-action="choose-teach-reason" data-index="${index}" ${disabledOption ? "disabled" : ""}>
            <span class="reason-icon">${ART.icon("lightbulb", 21)}</span>
            <strong>${esc(option.zh)}</strong>
            ${disabledOption ? `<i class="choice-mark wrong">${ART.icon("close", 17)}</i>` : ""}
          </button>`;
        }).join("")}
      </div>
      ${renderFeedbackPanel("装进邮包")}
    `;
  }

  function getSummary() {
    const todayKey = localDayKey();
    const todayLogs = state.logs.filter((log) => localDayKey(log.ts) === todayKey);
    const todaySec = todayLogs.reduce((sum, log) => sum + (log.durationSec || 0), 0);
    const coreDone = UNITS.reduce((sum, unit) => sum + coreDoneCount(unit.id), 0);
    const teachDone = UNITS.filter((unit) => unitState(unit.id).skills.teach.done).length;
    const completed = UNITS.filter((unit) => unitState(unit.id).completedAt).length;
    const full = UNITS.filter((unit) => unitState(unit.id).fullBloomAt).length;
    const independent = state.logs.filter((log) => log.firstTry).length;
    const totalLogs = state.logs.length;
    const due = getDueItems();
    const sevenDays = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() - i);
      const key = localDayKey(date.getTime());
      const logs = state.logs.filter((log) => localDayKey(log.ts) === key);
      sevenDays.push({
        key,
        label: new Intl.DateTimeFormat("zh-CN", { weekday: "short" }).format(date).replace("周", ""),
        dateLabel: `${date.getMonth() + 1}/${date.getDate()}`,
        count: logs.length,
        minutes: Math.round(logs.reduce((sum, log) => sum + (log.durationSec || 0), 0) / 60),
        isToday: key === todayKey
      });
    }
    const unitRanking = UNITS.slice().sort((a, b) => {
      const aCore = coreDoneCount(a.id);
      const bCore = coreDoneCount(b.id);
      const aBright = brightCount(a.id);
      const bBright = brightCount(b.id);
      if ((aCore < 4) !== (bCore < 4)) return aCore < 4 ? -1 : 1;
      if (aBright !== bBright) return aBright - bBright;
      return a.number - b.number;
    });
    const focusUnits = unitRanking.filter((unit) => coreDoneCount(unit.id) < 4 || brightCount(unit.id) < 4).slice(0, 3);
    return {
      todayLogs,
      todaySec,
      todayMinutes: todaySec > 0 ? Math.max(1, Math.round(todaySec / 60)) : 0,
      coreDone,
      teachDone,
      completed,
      full,
      independent,
      totalLogs,
      due,
      sevenDays,
      focusUnits
    };
  }

  function renderParentTabs() {
    const tabs = [
      ["tonight", "今晚 3 分钟", "book"],
      ["report", "成长小报", "trophy"],
      ["curriculum", "教材地图", "map"]
    ];
    return `
      <div class="parent-tabs" role="tablist" aria-label="家长频道栏目">
        ${tabs.map(([key, label, iconName]) => `<button class="${parentTab === key ? "is-active" : ""}" type="button" role="tab" aria-selected="${
          parentTab === key
        }" data-action="parent-tab" data-tab="${key}">${ART.icon(iconName, 18)} ${label}</button>`).join("")}
      </div>`;
  }

  function renderTonightTab() {
    const unit = UNIT_MAP.get(parentUnitId) || UNITS[0];
    const parent = unit.parent;
    const us = unitState(unit.id);
    return `
      <section class="parent-tonight-layout">
        <div class="parent-focus-panel">
          <div class="parent-panel-head">
            <div>
              <span class="section-kicker">只给一张卡，不制造家长作业</span>
              <h2>今晚只陪 3 分钟</h2>
            </div>
            <label class="unit-select-wrap">
              <span>选择单元</span>
              <select id="parent-unit-select" aria-label="选择要陪练的单元">
                ${UNITS.map((item) => `<option value="${item.id}" ${item.id === unit.id ? "selected" : ""}>${item.vol === "2A" ? "上" : "下"}·${item.number} ${item.titleZh}</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="parent-target-card" style="--accent:${unit.accent};--soft:${unit.accentSoft}">
            <span class="target-badge">${unit.badge} ${unit.volLabel} · Unit ${unit.number}</span>
            <h3>${unit.station} · ${unit.titleZh}</h3>
            <div class="parent-target-en">${esc(parent.target)}</div>
            <div class="parent-target-sentence">
              ${renderAudioButton(unit.keySentence.en, "和孩子一起听", { variant: "outline", icon: "volume" })}
              ${renderAudioButton(unit.keySentence.en, "慢一点", { slow: true, variant: "ghost", icon: "slow" })}
            </div>
            <div class="parent-target-scene">${ART.unitScene(unit)}</div>
          </div>
          <div class="three-step-grid">
            ${parent.steps.map((step, index) => `<article class="three-step-card"><span>${["听", "等", "夸"][index]}</span><p>${esc(step)}</p></article>`).join("")}
          </div>
          <div class="parent-detail-grid">
            <article><span class="detail-label">${ART.icon("home", 17)} 家里就能做</span><p>${esc(parent.homeTask)}</p></article>
            <article><span class="detail-label">${ART.icon("lightbulb", 17)} 容易踩的小坑</span><p>${esc(parent.pitfall)}</p></article>
            <article><span class="detail-label">${ART.icon("users", 17)} 可以这样问</span><p>${esc(parent.question)}</p></article>
            <article><span class="detail-label">${ART.icon("spark", 17)} 20 秒微提示</span><p>${esc(parent.microTip)}</p></article>
          </div>
          <div class="parent-action-row">
            <button class="btn btn-primary" type="button" data-action="start-coaching" data-unit="${unit.id}">${ART.icon("mic", 19)} 和孩子单练“开口喇叭”</button>
            <button class="btn btn-secondary" type="button" data-action="open-unit" data-unit="${unit.id}">${ART.icon("mail", 19)} 看本单元全貌</button>
            <button class="btn btn-ghost" type="button" data-action="start-short">${ART.icon("send", 19)} 让孩子自己送一封信</button>
          </div>
          <div class="parent-status-line">
            ${skillPills(unit.id)}
            <span>当前：${coreDoneCount(unit.id)}/4 核心花瓣${us.skills.teach.done ? " · ★ 已满花" : " · ★ 待解锁"}</span>
          </div>
        </div>
        <aside class="parent-tonight-aside">
          <span class="mini-label">陪玩原则</span>
          <h3>先关系，再发音；先意思，再语法。</h3>
          <ul class="parent-principles">
            <li><span>01</span><p><strong>不替孩子翻译</strong>先让他点听、看图、猜意思。</p></li>
            <li><span>02</span><p><strong>答错先问一句</strong>“你想再听一遍吗？”而不是直接公布答案。</p></li>
            <li><span>03</span><p><strong>一次只修一个点</strong>影响理解最大的那个词，修好就停。</p></li>
            <li><span>04</span><p><strong>让孩子当老师</strong>把正确说法教给啵啵，比机械重复更有效。</p></li>
          </ul>
          <div class="aside-quote">“今天只聊一句，也是在真实地使用英语。”</div>
        </aside>
      </section>`;
  }

  function renderReportTab() {
    const summary = getSummary();
    const maxMinutes = Math.max(1, ...summary.sevenDays.map((day) => day.minutes));
    const recommendations = [];
    if (summary.due.length) {
      recommendations.push({
        icon: "shuffle",
        title: `先收 ${Math.min(summary.due.length, 4)} 封重逢信`,
        text: "间隔复习换成新玩法，不需要把旧题重新做一遍。",
        action: "start-review",
        label: "开始重逢"
      });
    }
    for (const unit of summary.focusUnits.slice(0, 2)) {
      recommendations.push({
        icon: "send",
        title: `${unit.station}：${coreDoneCount(unit.id)}/4 核心花瓣`,
        text: coreDoneCount(unit.id) < 4 ? unit.summary : "核心任务已完成，可以补一次“小老师”让花朵满开。",
        action: "open-unit",
        unitId: unit.id,
        label: "查看这一课"
      });
    }
    return `
      <section class="parent-report">
        <div class="report-summary-grid">
          <article class="summary-tile tile-coral"><span>${ART.icon("mail", 22)}</span><div><strong>${summary.completed}<small>/12</small></strong><p>已送达邮区</p></div></article>
          <article class="summary-tile tile-mint"><span>${ART.icon("flower", 22)}</span><div><strong>${summary.coreDone}<small>/48</small></strong><p>核心声音花瓣</p></div></article>
          <article class="summary-tile tile-gold"><span>${ART.icon("clock", 22)}</span><div><strong>${summary.todayMinutes}<small>分钟</small></strong><p>今天实际练习</p></div></article>
          <article class="summary-tile tile-purple"><span>${ART.icon("spark", 22)}</span><div><strong>${summary.teachDone}<small>/12</small></strong><p>完成“小老师”</p></div></article>
        </div>

        <div class="report-main-grid">
          <article class="report-card rhythm-card">
            <div class="report-card-head">
              <div><span class="section-kicker">近 7 天</span><h2>探索节奏</h2></div>
              <span class="report-note">${summary.totalLogs ? `共完成 ${summary.totalLogs} 个声音任务` : "还没有开始，今天正合适"}</span>
            </div>
            <div class="rhythm-chart" aria-label="近七天每天练习分钟数">
              ${summary.sevenDays.map((day) => {
                const height = day.minutes > 0 ? Math.max(16, Math.round((day.minutes / maxMinutes) * 102)) : 7;
                return `<div class="rhythm-day ${day.isToday ? "is-today" : ""}">
                  <span class="bar-value">${day.minutes ? `${day.minutes}′` : ""}</span>
                  <div class="bar-track"><i class="${day.minutes === 0 ? "is-zero" : ""}" style="height:${height}px"></i></div>
                  <strong>${day.label}</strong><small>${day.dateLabel}</small>
                </div>`;
              }).join("")}
            </div>
            <div class="rhythm-foot">
              <span>独立完成 <strong>${summary.independent}</strong> / ${summary.totalLogs || 0} 次</span>
              <p>${summary.totalLogs ? "“独立完成”只统计没有点线索、没有答错的过程，不是考试成绩，也不用于排名。" : "建议先从 5 分钟送一封信开始，观察孩子是否愿意主动重听和开口。"}</p>
            </div>
          </article>

          <article class="report-card recommendation-card">
            <div class="report-card-head">
              <div><span class="section-kicker">下一步建议</span><h2>今天怎么陪最省力</h2></div>
            </div>
            <div class="recommendation-list">
              ${
                recommendations.length
                  ? recommendations.map((item) => `<div class="recommendation-item">
                      <span>${ART.icon(item.icon, 20)}</span>
                      <div><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></div>
                      <button class="btn btn-cream btn-sm" type="button" data-action="${item.action}" ${
                        item.unitId ? `data-unit="${item.unitId}"` : ""
                      }>${item.label}</button>
                    </div>`).join("")
                  : `<div class="recommendation-empty"><strong>所有邮区都满花啦！</strong><p>可以让孩子挑最喜欢的邮区自由重玩，或者把一句英语带到今天的生活里。</p></div>`
              }
            </div>
          </article>
        </div>

        <article class="report-card unit-progress-card">
          <div class="report-card-head">
            <div><span class="section-kicker">12 个邮区</span><h2>知识点掌握概览</h2></div>
            <span class="report-note">实心＝已完成 · 亮色＝独立完成 · ★＝小老师</span>
          </div>
          <div class="unit-progress-list">
            ${UNITS.map((unit) => {
              const status = unitStatus(unit.id);
              const statusText = status === "full" ? "满花" : status === "done" ? "已送达" : status === "doing" ? "进行中" : "未开始";
              return `<div class="unit-progress-row" style="--row-accent:${unit.accent};--row-soft:${unit.accentSoft}">
                <span class="row-badge">${unit.badge}</span>
                <div class="row-main"><strong>${unit.vol === "2A" ? "上" : "下"}·${unit.number} ${unit.station}</strong><small>${unit.englishTitle}</small></div>
                ${skillPills(unit.id)}
                <span class="row-status status-${status}">${statusText}</span>
                <button class="btn btn-ghost btn-sm" type="button" data-action="open-unit" data-unit="${unit.id}">看详情</button>
              </div>`;
            }).join("")}
          </div>
        </article>

        <div class="report-toolbar">
          <div>
            <button class="btn btn-secondary" type="button" data-action="print-report">${ART.icon("print", 18)} 打印成长小报</button>
            <button class="btn btn-cream" type="button" data-action="export-data">${ART.icon("download", 18)} 导出学习档案 JSON</button>
          </div>
          <div class="reset-zone">
            ${
              resetArmed
                ? `<span>会清空全部邮区、花瓣和记录，保留称呼与设置。</span>
                   <button class="btn btn-danger-soft btn-sm" type="button" data-action="confirm-reset">确认清空</button>
                   <button class="btn btn-ghost btn-sm" type="button" data-action="cancel-reset">先不清空</button>`
                : `<button class="text-link subtle-danger" type="button" data-action="arm-reset">${ART.icon("reset", 16)} 清空学习记录</button>`
            }
          </div>
        </div>
      </section>`;
  }

  function renderCurriculumTab() {
    return `
      <section class="curriculum-panel">
        <div class="curriculum-note">
          <div class="curriculum-note-icon">${ART.icon("book", 25)}</div>
          <div><strong>覆盖范围与使用边界</strong><p>${esc(DATA.versionNote)} 本游戏是原创练习与亲子共学工具，不替代学校系统教学，也不做诊断或排名。</p></div>
        </div>
        <div class="curriculum-table-wrap">
          <table class="curriculum-table">
            <thead><tr><th>学期 / 单元</th><th>主题与核心语言</th><th>家庭辅导重点</th><th></th></tr></thead>
            <tbody>
              ${UNITS.map((unit) => `<tr>
                <td><span class="curriculum-badge" style="--b:${unit.accent};--bs:${unit.accentSoft}">${unit.badge}</span><div><strong>${unit.vol === "2A" ? "上册" : "下册"} Unit ${unit.number}</strong><small>${unit.englishTitle}</small></div></td>
                <td><strong>${unit.titleZh}</strong><p>${esc(unit.parent.target)}</p></td>
                <td>${esc(unit.parent.pitfall)}</td>
                <td><button class="btn btn-cream btn-sm" type="button" data-action="open-unit" data-unit="${unit.id}">打开</button></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="curriculum-sources">
          <strong>公开同步资料核对</strong>
          ${DATA.sources.map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${esc(source.label)} ${ART.icon("arrowRight", 15)}</a>`).join("")}
          <p>游戏中的角色、插画、玩法、题目表达与音频均为原创；未复制教材页面或插图。</p>
        </div>
      </section>`;
  }

  function renderParent() {
    return `
      <div class="page parent-page">
        ${renderHeader("parent")}
        <main id="main-content" class="page-shell parent-shell">
          <section class="page-heading-row parent-heading">
            <div>
              <span class="section-kicker">${ART.icon("parent", 16)} 家长频道 · 先给方法，再看数据</span>
              <h1>今晚，怎么陪孩子说一句英语？</h1>
              <p>不需要您英语很流利。每课只给一张 3 分钟卡、一条家庭任务和一条容易踩的小坑。</p>
            </div>
            <button class="btn btn-ghost" type="button" data-action="go-map">${ART.icon("arrowLeft", 18)} 回声音地图</button>
          </section>
          ${renderParentTabs()}
          <div class="parent-tab-body">
            ${parentTab === "tonight" ? renderTonightTab() : parentTab === "report" ? renderReportTab() : renderCurriculumTab()}
          </div>
        </main>
        ${renderMobileNav("parent")}
      </div>`;
  }

  function skillDescription(skill) {
    return {
      listen: "听单词和整句话，找到声音的意思",
      stamp: "按顺序拼声音块，给单词盖邮戳",
      train: "把打乱的词块接成完整句子",
      speak: "在真实情境里选回应并大声说",
      teach: "帮啵啵改错，还能说出为什么"
    }[skill];
  }

  function openModal(nextModal) {
    modal = nextModal;
    renderModal(true);
  }

  function closeModal() {
    const refreshAfterClose = modal && modal.type === "settings";
    modal = null;
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (refreshAfterClose) renderApp();
  }

  function renderUnitModal() {
    const unit = UNIT_MAP.get(modal.unitId) || UNITS[0];
    const us = unitState(unit.id);
    const status = unitStatus(unit.id);
    const mainLabel = status === "new" ? "收下这封信 · 完整 5 关" : status === "full" ? "再练一遍满花邮区" : "继续送这封信 · 完整 5 关";
    return `
      <div class="modal-card unit-modal" style="--accent:${unit.accent};--soft:${unit.accentSoft}" role="dialog" aria-modal="true" aria-labelledby="unit-modal-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭单元详情">${ART.icon("close", 22)}</button>
        <div class="unit-modal-hero">
          <div class="unit-modal-scene">
            ${ART.unitScene(unit)}
            <span class="unit-modal-scene-badge">${unit.badge}</span>
          </div>
          <div class="unit-modal-title">
            <span class="mini-label">${unit.volLabel} · Unit ${unit.number} · ${unit.station}</span>
            <h2 id="unit-modal-title">${unit.titleZh}</h2>
            <p class="unit-en-title">${esc(unit.englishTitle)}</p>
            <p>${esc(unit.summary)}</p>
          </div>
          <div class="unit-modal-progress">
            ${skillPills(unit.id)}
            <span>${coreDoneCount(unit.id)}/4 核心花瓣${
              us.fullBloomAt ? " · ★ 满花" : us.skills.teach.done ? " · ★ 小老师已点亮" : ""
            }</span>
          </div>
        </div>
        <div class="unit-modal-grid">
          <div class="unit-modal-main">
            <section class="modal-section">
              <div class="modal-section-head"><h3>本课核心声音</h3><span>点喇叭就能听</span></div>
              <div class="unit-key-sentence">
                <div><strong>${esc(unit.keySentence.en)}</strong><p>${esc(unit.keySentence.zh)}</p></div>
                <div class="unit-key-audio">
                  ${renderAudioButton(unit.keySentence.en, "听一听", { variant: "primary", icon: "volume" })}
                  ${renderAudioButton(unit.keySentence.en, "慢一点", { slow: true, variant: "outline", icon: "slow" })}
                </div>
              </div>
            </section>
            <section class="modal-section">
              <div class="modal-section-head"><h3>先认识这些声音包裹</h3><span>${unit.words.length} 个词块</span></div>
              <div class="word-chip-grid">
                ${unit.words.map((word) => `<button class="word-chip" type="button" data-action="speak" data-speak-text="${esc(word.en)}" data-slow="false">
                  <span>${word.emoji}</span><strong>${esc(word.en)}</strong><small>${esc(word.zh)}</small>${ART.icon("volume", 15)}
                </button>`).join("")}
              </div>
            </section>
            <section class="modal-section">
              <div class="modal-section-head"><h3>五枚声音花瓣</h3><span>可以完整送信，也可以单独练一种本领</span></div>
              <div class="skill-mission-grid">
                ${SKILL_ORDER.map((skill) => {
                  const meta = SKILL_META[skill];
                  const entry = us.skills[skill];
                  return `<button class="skill-mission-card ${entry.done ? "is-done" : ""} ${entry.bright ? "is-bright" : ""} ${skill === "teach" ? "is-bonus" : ""}"
                    type="button" data-action="start-skill" data-unit="${unit.id}" data-skill="${skill}" style="--m:${meta.color}">
                    <span class="mission-icon">${ART.icon(meta.icon, 23)}</span>
                    <span class="mission-copy"><strong>${meta.name}${skill === "teach" ? " · 满花挑战" : ""}</strong><small>${skillDescription(skill)}</small></span>
                    <span class="mission-state">${entry.done ? (entry.bright ? "独立完成" : "已送达") : "去练习"}${ART.icon("arrowRight", 16)}</span>
                  </button>`;
                }).join("")}
              </div>
            </section>
          </div>
          <aside class="unit-modal-aside">
            <div class="parent-mini-card">
              <span class="mini-label">${ART.icon("parent", 16)} 给家长的一张卡</span>
              <h3>今晚只聊这一句</h3>
              <div class="parent-mini-target">${esc(unit.parent.target)}</div>
              <p>${esc(unit.parent.tonight)}</p>
              <dl>
                <div><dt>家里这样做</dt><dd>${esc(unit.parent.homeTask)}</dd></div>
                <div><dt>容易踩的坑</dt><dd>${esc(unit.parent.pitfall)}</dd></div>
              </dl>
              <button class="text-link" type="button" data-action="open-parent-quick" data-unit="${unit.id}">打开完整陪玩卡 ${ART.icon("arrowRight", 16)}</button>
            </div>
            <button class="btn btn-primary btn-xl unit-start-btn" type="button" data-action="start-unit" data-unit="${unit.id}">
              <span class="btn-icon-circle">${ART.icon("send", 21)}</span>
              <span class="btn-copy"><strong>${mainLabel}</strong><small>听、拼、排句、开口，再当一次小老师</small></span>
              ${ART.icon("arrowRight", 20)}
            </button>
            <p class="modal-safe-note">${ART.icon("clock", 15)} 建议 5–8 分钟，可以随时停下，进度不会清零。</p>
          </aside>
        </div>
      </div>`;
  }

  function renderPostcardModal() {
    const unit = UNIT_MAP.get(selectedPostcardUnitId) || UNIT_MAP.get("u1");
    const us = unitState(unit.id);
    const bloom = Boolean(us.fullBloomAt);
    return `
      <div class="modal-card postcard-modal" role="dialog" aria-modal="true" aria-labelledby="postcard-modal-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭声音明信片">${ART.icon("close", 22)}</button>
        <div class="postcard-print-card" style="--accent:${unit.accent};--soft:${unit.accentSoft}">
          <div class="postcard-art-wrap">
            ${ART.postcardArt(unit)}
            <span class="postcard-ribbon">${unit.volLabel} · Unit ${unit.number}</span>
          </div>
          <div class="postcard-main">
            <div class="postcard-topline">
              <span>SOUND LETTER · 声芽岛声音明信片</span>
              <span class="postcard-number">NO. ${String(unit.number).padStart(2, "0")}</span>
            </div>
            <h2 id="postcard-modal-title">${unit.station} · ${unit.titleZh}</h2>
            <p class="postcard-english">${esc(unit.englishTitle)}</p>
            <div class="postcard-message">
              <span>这封信里装着的声音</span>
              <strong>${esc(unit.keySentence.en)}</strong>
              <p>${esc(unit.keySentence.zh)}</p>
            </div>
            <div class="postcard-footer">
              <div class="postcard-sign">
                <span>小邮差</span>
                <strong>${esc(state.avatar)} ${esc(state.name)}</strong>
                <small>${formatDate(us.postcardDate, true)} 送达</small>
              </div>
              <div class="postcard-seal ${bloom ? "is-bloom" : ""}">
                <span>${unit.stampReward.emoji}</span>
                <strong>${bloom ? "★ 满花纪念" : unit.stampReward.subtitle}</strong>
                <small>${unit.stampReward.name}</small>
              </div>
            </div>
          </div>
        </div>
        <div class="postcard-modal-actions">
          <div>
            <strong>${bloom ? "这朵声芽花已经满开。" : "完成“小老师”挑战，就能在明信片上盖上金色满花星。"}</strong>
            <span>明信片由本机生成，可打印成卡片；不含账号或设备信息。</span>
          </div>
          <div>
            <button class="btn btn-secondary" type="button" data-action="print-postcard">${ART.icon("print", 18)} 打印明信片</button>
            <button class="btn btn-ghost" type="button" data-action="close-modal">先收下</button>
          </div>
        </div>
      </div>`;
  }

  function renderParentGateModal() {
    return `
      <div class="modal-card small-modal parent-gate-modal" role="dialog" aria-modal="true" aria-labelledby="parent-gate-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭家长验证">${ART.icon("close", 22)}</button>
        <div class="gate-icon">${ART.icon("parent", 31)}</div>
        <span class="mini-label">家长频道</span>
        <h2 id="parent-gate-title">请家长来开门</h2>
        <p>学习小报和重置按钮放在这里，避免孩子误触。答对下面这道小算术就可以进入。</p>
        <form id="parent-gate-form" class="gate-form" novalidate>
          <label for="parent-gate-input">8 × 7 = ?</label>
          <div class="gate-input-row">
            <input id="parent-gate-input" name="answer" type="text" inputmode="numeric" autocomplete="off" placeholder="输入答案" autofocus />
            <button class="btn btn-primary" type="submit">进入家长频道 ${ART.icon("arrowRight", 18)}</button>
          </div>
          <p class="gate-error" id="gate-error" role="alert">${esc(modal.error || "")}</p>
        </form>
        <div class="gate-footnote">${ART.icon("lock", 15)} 这道门只是防误触，不是账号或密码；所有记录都只在本机。</div>
      </div>`;
  }

  function renderParentQuickModal() {
    const unit = UNIT_MAP.get(modal.unitId) || UNITS[0];
    const parent = unit.parent;
    return `
      <div class="modal-card quick-parent-modal" style="--accent:${unit.accent};--soft:${unit.accentSoft}" role="dialog" aria-modal="true" aria-labelledby="quick-parent-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭陪玩卡">${ART.icon("close", 22)}</button>
        <div class="quick-parent-head">
          <span class="quick-badge">${unit.badge}</span>
          <div><span class="mini-label">${unit.volLabel} · Unit ${unit.number} · ${unit.station}</span><h2 id="quick-parent-title">今晚 3 分钟陪玩卡</h2></div>
        </div>
        <div class="quick-target">
          <span>今天只聊这一组声音</span>
          <strong>${esc(parent.target)}</strong>
          <div>${renderAudioButton(unit.keySentence.en, "和孩子听一次", { variant: "outline", icon: "volume" })}</div>
        </div>
        <div class="quick-steps">
          ${parent.steps.map((step, index) => `<div><span>${index + 1}</span><p>${esc(step)}</p></div>`).join("")}
        </div>
        <div class="quick-parent-grid">
          <article><strong>${ART.icon("home", 17)} 家里就能做</strong><p>${esc(parent.homeTask)}</p></article>
          <article><strong>${ART.icon("lightbulb", 17)} 容易踩的小坑</strong><p>${esc(parent.pitfall)}</p></article>
          <article><strong>${ART.icon("users", 17)} 可以问孩子</strong><p>${esc(parent.question)}</p></article>
          <article><strong>${ART.icon("spark", 17)} 20 秒提醒</strong><p>${esc(parent.microTip)}</p></article>
        </div>
        <div class="quick-parent-actions">
          <button class="btn btn-primary" type="button" data-action="start-coaching" data-unit="${unit.id}">${ART.icon("mic", 18)} 一起单练“开口喇叭”</button>
          <button class="btn btn-secondary" type="button" data-action="open-parent">${ART.icon("parent", 18)} 进入完整家长频道</button>
        </div>
      </div>`;
  }

  function renderSettingsModal() {
    const settings = state.settings;
    return `
      <div class="modal-card settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭设置">${ART.icon("close", 22)}</button>
        <span class="mini-label">小邮差档案与设备设置</span>
        <h2 id="settings-title">设置</h2>
        <div class="settings-section">
          <label class="field-label" for="settings-name">怎么称呼你？</label>
          <input id="settings-name" class="text-input" type="text" maxlength="10" value="${esc(
            modal.draftName ?? state.name
          )}" placeholder="小邮差" />
          <span class="field-help">最多 10 个字，只会显示在这台设备上。</span>
          <div class="avatar-picker" role="group" aria-label="选择头像">
            ${AVATARS.map((avatar) => `<button class="${state.avatar === avatar ? "is-selected" : ""}" type="button" data-action="choose-avatar" data-avatar="${avatar}" aria-pressed="${
              state.avatar === avatar
            }">${avatar}</button>`).join("")}
          </div>
        </div>
        <div class="settings-section">
          <h3>声音与动态</h3>
          <button class="setting-toggle-row" type="button" data-action="toggle-setting" data-key="sound" aria-pressed="${settings.sound}">
            <span class="setting-icon">${ART.icon("volume", 20)}</span>
            <span><strong>音效与英文朗读</strong><small>关闭后仍可看文字完成所有活动</small></span>
            <i class="${settings.sound ? "is-on" : ""}"></i>
          </button>
          <button class="setting-toggle-row" type="button" data-action="toggle-setting" data-key="slowSpeech" aria-pressed="${settings.slowSpeech}">
            <span class="setting-icon">${ART.icon("slow", 20)}</span>
            <span><strong>整体放慢朗读</strong><small>适合刚开始听英语，或需要更清楚节奏的孩子</small></span>
            <i class="${settings.slowSpeech ? "is-on" : ""}"></i>
          </button>
          <button class="setting-toggle-row" type="button" data-action="toggle-setting" data-key="reduceMotion" aria-pressed="${settings.reduceMotion}">
            <span class="setting-icon">${ART.icon("spark", 20)}</span>
            <span><strong>减少动态效果</strong><small>关闭飘动、弹跳和彩纸，保留清晰反馈</small></span>
            <i class="${settings.reduceMotion ? "is-on" : ""}"></i>
          </button>
        </div>
        <div class="settings-section privacy-box">
          <span>${ART.icon("lock", 18)}</span>
          <p>无账号、无广告、无网络请求；称呼、进度、录音与学习记录都只留在当前设备。录音不会保存，也不会上传。</p>
        </div>
        <div class="settings-actions">
          <button class="btn btn-primary" type="button" data-action="save-profile">保存并回到游戏</button>
          <button class="btn btn-ghost" type="button" data-action="close-modal">取消</button>
        </div>
        <p class="settings-storage">${storageAvailable ? "本地保存正常：关闭页面后，下次还能继续。" : "当前浏览器不允许本地保存，本次游玩仍可进行，但关闭页面后记录不会保留。"}</p>
      </div>`;
  }

  function renderExitConfirmModal() {
    return `
      <div class="modal-card small-modal exit-modal" role="dialog" aria-modal="true" aria-labelledby="exit-title">
        <button class="modal-close" type="button" data-action="close-modal" aria-label="继续送信">${ART.icon("close", 22)}</button>
        <div class="gate-icon">${ART.icon("mail", 30)}</div>
        <h2 id="exit-title">先把这封信放回邮包吗？</h2>
        <p>已经完成的站点会保存下来，不会扣花瓣。没完成的这一站，下次可以从声音地图重新进入。</p>
        <div class="exit-actions">
          <button class="btn btn-primary" type="button" data-action="continue-game">继续送信</button>
          <button class="btn btn-ghost" type="button" data-action="confirm-exit">先回声音地图</button>
        </div>
      </div>`;
  }

  function renderModal(focus = false) {
    if (!modal) {
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
      return;
    }
    let content = "";
    if (modal.type === "unit") content = renderUnitModal();
    else if (modal.type === "postcard") content = renderPostcardModal();
    else if (modal.type === "parent-gate") content = renderParentGateModal();
    else if (modal.type === "parent-quick") content = renderParentQuickModal();
    else if (modal.type === "settings") content = renderSettingsModal();
    else if (modal.type === "exit-confirm") content = renderExitConfirmModal();
    modalRoot.innerHTML = `<div class="modal-backdrop">${content}</div>`;
    document.body.classList.add("modal-open");
    if (focus) {
      requestAnimationFrame(() => {
        const target = modalRoot.querySelector("[autofocus]") || modalRoot.querySelector(".modal-close");
        if (target) target.focus({ preventScroll: true });
      });
    }
  }

  function renderApp() {
    if (view === "parent" && !parentUnlocked) view = "home";
    let html = "";
    if (view === "home") html = renderHome();
    else if (view === "map") html = renderMap();
    else if (view === "collection") html = renderCollection();
    else if (view === "parent") html = renderParent();
    else if (view === "game") html = renderGame();
    else if (view === "finish") html = renderFinish();
    else html = renderHome();
    appEl.innerHTML = html;
    document.body.dataset.view = view;
    document.body.classList.toggle("reduce-motion", Boolean(state.settings.reduceMotion));
    syncAudioButtons(AUDIO.getState());
  }

  function syncAudioButtons(audioState) {
    document.querySelectorAll("[data-action='speak'][data-speak-text]").forEach((button) => {
      const active = Boolean(audioState.playing && button.dataset.speakText === audioState.text);
      button.classList.toggle("is-speaking", active);
    });
  }

  function showToast(message, tone = "") {
    if (!toastRoot) return;
    clearTimeout(toastTimer);
    toastRoot.innerHTML = `<div class="toast ${tone ? `toast-${tone}` : ""}" role="status">${esc(message)}</div>`;
    toastTimer = setTimeout(() => {
      toastRoot.innerHTML = "";
    }, 3200);
  }

  function celebrate(count = 26) {
    if (!confettiRoot || state.settings.reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#ff8062", "#ffd166", "#5fd0ae", "#6bbce8", "#8b70d8", "#ef7e9c"];
    confettiRoot.innerHTML = "";
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = `${5 + Math.random() * 90}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 160}px`);
      piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
      piece.style.animationDelay = `${Math.random() * 0.22}s`;
      piece.style.animationDuration = `${1.25 + Math.random() * 0.75}s`;
      piece.style.borderRadius = i % 3 === 0 ? "50%" : "3px";
      confettiRoot.appendChild(piece);
    }
    setTimeout(() => {
      confettiRoot.innerHTML = "";
    }, 2400);
  }

  function pokePopo() {
    const line = POPO_LINES[Math.floor(Math.random() * POPO_LINES.length)];
    AUDIO.playText(line.en);
    AUDIO.playSfx("select");
    const targets = document.querySelectorAll(".popo-poke");
    targets.forEach((el) => {
      el.classList.remove("is-wiggling");
      void el.offsetWidth;
      el.classList.add("is-wiggling");
    });
    if (view === "game") {
      const bubble = document.getElementById("companion-bubble");
      if (bubble) {
        const p = bubble.querySelector("p");
        if (p) p.textContent = line.zh;
      }
    } else {
      const speech = document.getElementById("hero-speech");
      if (speech) {
        const span = speech.querySelector("span:last-child");
        if (span) span.textContent = line.zh;
      }
    }
  }

  function openParentCenter() {
    closeModal();
    if (parentUnlocked) {
      view = "parent";
      parentTab = "tonight";
      parentUnitId = recommendUnitId();
      renderApp();
      window.scrollTo(0, 0);
    } else {
      openModal({ type: "parent-gate", error: "" });
    }
  }

  function submitParentGate() {
    const input = document.getElementById("parent-gate-input");
    const value = input ? input.value.trim() : "";
    if (Number(value) === 56) {
      parentUnlocked = true;
      closeModal();
      view = "parent";
      parentTab = "tonight";
      parentUnitId = recommendUnitId();
      renderApp();
      window.scrollTo(0, 0);
      return;
    }
    if (modal && modal.type === "parent-gate") {
      modal.error = value ? "还差一点，再算一次：8 × 7。" : "请先输入答案。";
      renderModal();
      const nextInput = document.getElementById("parent-gate-input");
      if (nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    }
  }

  function exportData() {
    const summary = getSummary();
    const payload = {
      exportedAt: new Date().toISOString(),
      game: "声芽岛·啵啵的声音邮局",
      edition: DATA.versionNote,
      profile: { name: state.name, avatar: state.avatar },
      summary: {
        completedUnits: summary.completed,
        fullBloomUnits: summary.full,
        corePetals: summary.coreDone,
        teacherStars: summary.teachDone,
        totalTasks: summary.totalLogs,
        independentTasks: summary.independent,
        dueReviews: summary.due.length
      },
      units: UNITS.map((unit) => ({
        id: unit.id,
        volume: unit.volLabel,
        number: unit.number,
        englishTitle: unit.englishTitle,
        titleZh: unit.titleZh,
        state: state.units[unit.id]
      })),
      recentSessions: state.sessions,
      activityLog: state.logs
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `声芽岛学习档案-${localDayKey()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("学习档案已导出到本机下载文件夹。", "success");
  }

  function printWithMode(mode) {
    const className = `print-mode-${mode}`;
    document.body.classList.add(className);
    const cleanup = () => {
      document.body.classList.remove(className);
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    setTimeout(cleanup, 1200);
  }

  function confirmReset() {
    const preserved = {
      name: state.name,
      avatar: state.avatar,
      settings: { ...state.settings }
    };
    state = freshState();
    state.name = preserved.name;
    state.avatar = preserved.avatar;
    state.settings = preserved.settings;
    resetArmed = false;
    parentUnitId = "u1";
    saveState();
    renderApp();
    showToast("学习记录已经清空，称呼与设置保留。");
  }

  function handleAction(actionEl, event) {
    const action = actionEl.dataset.action;
    if (!action) return;
    if (action === "speak") {
      event.preventDefault();
      const text = actionEl.dataset.speakText || "";
      const slow = actionEl.dataset.slow === "true" || Boolean(state.settings.slowSpeech);
      if (!state.settings.sound) {
        showToast("声音已经关闭，点右上角的小喇叭就能打开。");
        return;
      }
      AUDIO.playText(text, { slow });
      AUDIO.playSfx("tap");
      return;
    }
    if (action === "go-home") {
      closeModal();
      session = null;
      activity = null;
      cleanupMedia();
      view = "home";
      renderApp();
      window.scrollTo(0, 0);
    } else if (action === "go-map") {
      closeModal();
      if (view === "game") {
        cleanupMedia();
        session = null;
        activity = null;
      }
      view = "map";
      renderApp();
      window.scrollTo(0, 0);
    } else if (action === "go-collection") {
      closeModal();
      view = "collection";
      renderApp();
      window.scrollTo(0, 0);
    } else if (action === "open-parent") {
      openParentCenter();
    } else if (action === "toggle-sound") {
      state.settings.sound = !state.settings.sound;
      AUDIO.setEnabled(state.settings.sound);
      saveState();
      renderApp();
      if (modal && modal.type === "settings") renderModal();
    } else if (action === "open-settings") {
      openModal({ type: "settings" });
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "start-short") {
      startShortRoute();
    } else if (action === "start-long") {
      startLongRoute();
    } else if (action === "start-review") {
      startReview();
    } else if (action === "open-unit") {
      openModal({ type: "unit", unitId: actionEl.dataset.unit });
    } else if (action === "start-unit") {
      const unitId = actionEl.dataset.unit;
      closeModal();
      startUnit(unitId);
    } else if (action === "start-skill") {
      const unitId = actionEl.dataset.unit;
      const skill = actionEl.dataset.skill;
      closeModal();
      startUnit(unitId, skill);
    } else if (action === "start-coaching") {
      const unitId = actionEl.dataset.unit || parentUnitId;
      closeModal();
      startUnit(unitId, "speak");
    } else if (action === "open-postcard") {
      const unitId = actionEl.dataset.unit;
      if (!unitState(unitId).completedAt) {
        showToast("先完成这个邮区的四个核心声音任务，明信片就会飞来。");
        return;
      }
      selectedPostcardUnitId = unitId;
      openModal({ type: "postcard", unitId });
    } else if (action === "print-postcard") {
      printWithMode("postcard");
    } else if (action === "open-parent-quick") {
      quickParentUnitId = actionEl.dataset.unit || parentUnitId || recommendUnitId();
      openModal({ type: "parent-quick", unitId: quickParentUnitId });
    } else if (action === "popo-poke") {
      pokePopo();
    } else if (action === "game-exit") {
      openModal({ type: "exit-confirm" });
    } else if (action === "continue-game") {
      closeModal();
    } else if (action === "confirm-exit") {
      cleanupMedia();
      session = null;
      activity = null;
      closeModal();
      view = "map";
      renderApp();
      window.scrollTo(0, 0);
    } else if (action === "hint") {
      useHint();
    } else if (action === "continue-step") {
      if (activity && activity.skill === "listen") continueListen();
      else finishStep();
    } else if (action === "choose-listen") {
      chooseListen(Number(actionEl.dataset.index));
    } else if (action === "choose-chunk") {
      chooseChunk(Number(actionEl.dataset.index));
    } else if (action === "stamp-word") {
      stampWord();
    } else if (action === "choose-token") {
      chooseToken(Number(actionEl.dataset.index));
    } else if (action === "choose-reply") {
      chooseReply(Number(actionEl.dataset.index));
    } else if (action === "start-record") {
      startRecording();
    } else if (action === "stop-record") {
      stopRecording();
    } else if (action === "play-record") {
      playRecording();
    } else if (action === "self-again") {
      selfAgain();
    } else if (action === "self-clear") {
      selfClear();
    } else if (action === "choose-teach-sentence") {
      chooseTeachSentence(Number(actionEl.dataset.index));
    } else if (action === "choose-teach-reason") {
      chooseTeachReason(Number(actionEl.dataset.index));
    } else if (action === "parent-tab") {
      parentTab = actionEl.dataset.tab;
      resetArmed = false;
      renderApp();
      const tabs = document.querySelector(".parent-tabs");
      if (tabs) tabs.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "print-report") {
      printWithMode("report");
    } else if (action === "export-data") {
      exportData();
    } else if (action === "arm-reset") {
      resetArmed = true;
      renderApp();
    } else if (action === "cancel-reset") {
      resetArmed = false;
      renderApp();
    } else if (action === "confirm-reset") {
      confirmReset();
    } else if (action === "toggle-setting") {
      const key = actionEl.dataset.key;
      if (key && Object.prototype.hasOwnProperty.call(state.settings, key)) {
        if (modal && modal.type === "settings") {
          const input = document.getElementById("settings-name");
          if (input) modal.draftName = input.value;
        }
        state.settings[key] = !state.settings[key];
        if (key === "sound") AUDIO.setEnabled(state.settings.sound);
        document.body.classList.toggle("reduce-motion", Boolean(state.settings.reduceMotion));
        saveState();
        renderModal();
        renderApp();
      }
    } else if (action === "choose-avatar") {
      if (modal && modal.type === "settings") {
        const input = document.getElementById("settings-name");
        if (input) modal.draftName = input.value;
      }
      state.avatar = actionEl.dataset.avatar;
      saveState();
      renderModal();
    } else if (action === "save-profile") {
      const input = document.getElementById("settings-name");
      const name = input ? input.value.trim().slice(0, 10) : "";
      state.name = name || "小邮差";
      saveState();
      closeModal();
      renderApp();
      showToast("小邮差档案已经更新。", "success");
    }
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const actionEl = event.target.closest("[data-action]");
      if (!actionEl) return;
      handleAction(actionEl, event);
    });

    modalRoot.addEventListener("click", (event) => {
      if (event.target.classList.contains("modal-backdrop")) closeModal();
    });

    document.addEventListener("submit", (event) => {
      if (event.target && event.target.id === "parent-gate-form") {
        event.preventDefault();
        submitParentGate();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target && event.target.id === "parent-unit-select") {
        parentUnitId = event.target.value;
        renderApp();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal) {
        event.preventDefault();
        closeModal();
      }
    });

    window.addEventListener("beforeunload", cleanupMedia);
    window.addEventListener("afterprint", () => {
      document.body.classList.remove("print-mode-postcard", "print-mode-report");
    });

    if (!audioSyncBound) {
      AUDIO.subscribe(syncAudioButtons);
      audioSyncBound = true;
    }
  }

  function init() {
    AUDIO.setEnabled(state.settings.sound);
    document.body.classList.toggle("reduce-motion", Boolean(state.settings.reduceMotion));
    bindEvents();
    renderApp();
    window.scrollTo(0, 0);
  }

  init();
})();
