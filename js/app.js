(function () {
  const DATA = window.SoundPostData;
  const STORIES = window.SoundPostStoryData;
  const ART = window.SoundPostIllustrations;
  const AUDIO = window.SoundPostAudio;

  const UNITS = DATA.units;
  const UNIT_MAP = new Map(UNITS.map((unit) => [unit.id, unit]));
  const STORY_UNITS = STORIES.units;
  const VOICE = STORIES.voiceCast;
  const MODES = STORIES.modes;
  const AVATARS = ["🦊", "🐼", "🐣", "🐳", "🌟", "🌱"];
  const STORAGE_KEY = "popo-sound-post:story-theater:v1";
  const LEGACY_KEY = "popo-sound-post:fltrp:v1";

  const appEl = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");
  const confettiRoot = document.getElementById("confetti-root");

  let state = loadState();
  let route = { name: "home" };
  let session = null;
  let homeFilter = "all";
  let parentUnitId = "";
  let modalState = null;
  let toastTimer = null;
  let recordingTimer = null;
  let previewAudio = null;
  let lastFocusedElement = null;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[character];
    });
  }

  function freshProgress() {
    return {
      story: false,
      detective: false,
      notes: {},
      branches: {},
      speaking: false,
      modes: {},
      lastPlayed: 0
    };
  }

  function freshState() {
    const progress = {};
    UNITS.forEach((unit) => {
      progress[unit.id] = freshProgress();
    });
    return {
      version: 1,
      profile: { name: "小演员", avatar: "🦊" },
      settings: { sound: true, ambience: true, reducedMotion: false },
      progress,
      sessions: [],
      createdAt: Date.now()
    };
  }

  function mergeProgress(raw) {
    const base = freshProgress();
    if (!raw || typeof raw !== "object") return base;
    return {
      story: Boolean(raw.story),
      detective: Boolean(raw.detective),
      notes: raw.notes && typeof raw.notes === "object" ? Object.assign({}, raw.notes) : {},
      branches: raw.branches && typeof raw.branches === "object" ? Object.assign({}, raw.branches) : {},
      speaking: Boolean(raw.speaking),
      modes: raw.modes && typeof raw.modes === "object" ? Object.assign({}, raw.modes) : {},
      lastPlayed: Number(raw.lastPlayed) || 0
    };
  }

  function mergeState(raw) {
    const base = freshState();
    if (!raw || typeof raw !== "object") return base;
    const merged = {
      version: 1,
      profile: Object.assign({}, base.profile, raw.profile || {}),
      settings: Object.assign({}, base.settings, raw.settings || {}),
      progress: {},
      sessions: Array.isArray(raw.sessions) ? raw.sessions.slice(-100) : [],
      createdAt: Number(raw.createdAt) || Date.now()
    };
    merged.profile.name = String(merged.profile.name || "小演员").slice(0, 12);
    if (!AVATARS.includes(merged.profile.avatar)) merged.profile.avatar = "🦊";
    merged.settings.sound = Boolean(merged.settings.sound);
    merged.settings.ambience = Boolean(merged.settings.ambience);
    merged.settings.reducedMotion = Boolean(merged.settings.reducedMotion);
    UNITS.forEach((unit) => {
      merged.progress[unit.id] = mergeProgress(raw.progress ? raw.progress[unit.id] : null);
    });
    return merged;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw) return mergeState(raw);
    } catch (_) {}
    try {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
      if (legacy && legacy.profile) {
        const migrated = freshState();
        migrated.profile.name = String(legacy.profile.name || "小演员").slice(0, 12);
        migrated.profile.avatar = AVATARS.includes(legacy.profile.avatar) ? legacy.profile.avatar : "🦊";
        if (legacy.settings) {
          migrated.settings.sound = legacy.settings.sound !== false;
          migrated.settings.ambience = legacy.settings.ambience !== false;
        }
        return migrated;
      }
    } catch (_) {}
    return freshState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function unitProgress(unitId) {
    if (!state.progress[unitId]) state.progress[unitId] = freshProgress();
    return state.progress[unitId];
  }

  function touchUnit(unitId) {
    unitProgress(unitId).lastPlayed = Date.now();
    saveState();
  }

  function badgeStates(unitId) {
    const progress = unitProgress(unitId);
    const notesCount = Object.keys(progress.notes).length;
    const branchesCount = Object.keys(progress.branches).length;
    return [
      {
        id: "story",
        label: "听故事",
        icon: "🎧",
        done: Boolean(progress.story),
        desc: "听完本集完整对白"
      },
      {
        id: "knowledge",
        label: "懂知识",
        icon: "💡",
        done: notesCount >= 3,
        desc: "完成 3 个知识锦囊"
      },
      {
        id: "express",
        label: "会表达",
        icon: "🎭",
        done: branchesCount >= 3 && Boolean(progress.speaking),
        desc: "通过 3 轮分支回应并完成开口任务"
      },
      {
        id: "challenge",
        label: "敢挑战",
        icon: "🧭",
        done: Boolean(progress.detective) && Boolean(progress.modes.long && progress.modes.long.done),
        desc: "完成证据推断与 15 分钟完整场"
      }
    ];
  }

  function masteryCount(unitId) {
    return badgeStates(unitId).filter((badge) => badge.done).length;
  }

  function isExplored(unitId) {
    const progress = unitProgress(unitId);
    return Boolean(
      progress.story ||
        progress.detective ||
        progress.speaking ||
        Object.keys(progress.notes).length ||
        Object.keys(progress.branches).length ||
        Object.keys(progress.modes).length
    );
  }

  function recommendUnitId() {
    const started = UNITS.find((unit) => isExplored(unit.id) && masteryCount(unit.id) < 4);
    if (started) return started.id;
    const fresh = UNITS.find((unit) => masteryCount(unit.id) < 4);
    return (fresh || UNITS[0]).id;
  }

  function nextUnitId(unitId) {
    const index = UNITS.findIndex((unit) => unit.id === unitId);
    if (index < 0 || index >= UNITS.length - 1) return "";
    return UNITS[index + 1].id;
  }

  function totalMinutes() {
    const seconds = state.sessions.reduce((sum, item) => sum + (Number(item.seconds) || 0), 0);
    return Math.round(seconds / 60);
  }

  function weeklyMinutes() {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const seconds = state.sessions
      .filter((item) => Number(item.at) >= weekAgo)
      .reduce((sum, item) => sum + (Number(item.seconds) || 0), 0);
    return Math.round(seconds / 60);
  }

  function overallStats() {
    return {
      explored: UNITS.filter((unit) => isExplored(unit.id)).length,
      mastered: UNITS.filter((unit) => masteryCount(unit.id) === 4).length,
      speaking: UNITS.filter((unit) => unitProgress(unit.id).speaking).length,
      minutes: totalMinutes(),
      weeklyMinutes: weeklyMinutes()
    };
  }

  function formatDate(timestamp) {
    const date = new Date(Number(timestamp) || Date.now());
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${month}月${day}日 ${hour}:${minute}`;
  }

  function formatSeconds(seconds) {
    const value = Math.max(1, Math.round(Number(seconds) || 0));
    if (value < 60) return `${value} 秒`;
    const minutes = Math.floor(value / 60);
    const rest = value % 60;
    return rest ? `${minutes} 分 ${rest} 秒` : `${minutes} 分钟`;
  }

  function hashSeed(text) {
    let seed = 2166136261;
    const value = String(text || "");
    for (let index = 0; index < value.length; index += 1) {
      seed ^= value.charCodeAt(index);
      seed = Math.imul(seed, 16777619);
    }
    return seed >>> 0 || 1;
  }

  function seededShuffle(items, seedText) {
    const list = items.slice();
    let seed = hashSeed(seedText);
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (let index = list.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      const temp = list[index];
      list[index] = list[swapIndex];
      list[swapIndex] = temp;
    }
    return list;
  }

  function showToast(message, tone = "info") {
    if (!toastRoot) return;
    clearTimeout(toastTimer);
    toastRoot.innerHTML = `<div class="toast toast-${esc(tone)}" role="status">${esc(message)}</div>`;
    toastTimer = setTimeout(() => {
      toastRoot.innerHTML = "";
    }, 3200);
  }

  function audioPill(text, voice = "narrator", label = "听示范", extraClass = "", slow = false) {
    return `<button type="button" class="audio-pill ${esc(extraClass)}" data-action="play-audio" data-text="${esc(
      text
    )}" data-voice="${esc(voice)}" data-slow="${slow ? "1" : "0"}" aria-label="${esc(label)}：${esc(text)}">${ART.icon(
      slow ? "slow" : "volume",
      17
    )}<span>${esc(label)}</span></button>`;
  }

  function voiceAvatar(voiceId, extraClass = "") {
    const meta = VOICE[voiceId] || VOICE.narrator;
    return `<span class="voice-avatar ${esc(extraClass)}" style="--voice-color:${esc(meta.color)}" aria-hidden="true">${meta.emoji}</span>`;
  }

  function masteryDots(unitId, withLabels = false) {
    const badges = badgeStates(unitId);
    return `<span class="mastery-dots ${withLabels ? "with-labels" : ""}" aria-label="掌握进度 ${masteryCount(
      unitId
    )}/4">${badges
      .map(
        (badge) =>
          `<span class="mastery-dot ${badge.done ? "is-done" : ""}" title="${esc(badge.label)}">${
            withLabels ? `<span class="mastery-dot-icon">${badge.icon}</span><span>${esc(badge.label)}</span>` : badge.icon
          }</span>`
      )
      .join("")}</span>`;
  }

  function renderHeader(active) {
    const navItems = [
      { id: "home", label: "情景剧场", href: "#/home", icon: "play" },
      { id: "episodes", label: "12 集地图", href: "#/episodes", icon: "map" },
      { id: "collection", label: "我的徽章", href: "#/collection", icon: "trophy" },
      { id: "parent", label: "家长共学", href: "#/parent", icon: "parent" }
    ];
    const soundOn = state.settings.sound;
    return `<header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/home" aria-label="声芽岛 · 啵啵情景剧场首页">
          ${ART.logoMark()}
          <span class="brand-text"><strong>声芽岛</strong><small>啵啵情景剧场</small></span>
        </a>
        <nav class="main-nav" aria-label="主导航">
          ${navItems
            .map(
              (item) =>
                `<a class="nav-link ${active === item.id ? "is-active" : ""}" href="${item.href}" ${
                  active === item.id ? 'aria-current="page"' : ""
                }>${ART.icon(item.icon, 18)}<span>${esc(item.label)}</span></a>`
            )
            .join("")}
        </nav>
        <div class="header-actions">
          <button type="button" class="icon-button sound-toggle ${soundOn ? "" : "is-off"}" data-action="toggle-sound" data-sound-toggle aria-label="${
            soundOn ? "关闭声音" : "打开声音"
          }" aria-pressed="${soundOn}">
            ${ART.icon("volume", 19)}
            <span class="sound-toggle-label">${soundOn ? "声音开" : "声音关"}</span>
          </button>
          <button type="button" class="profile-chip" data-action="open-settings" aria-label="打开小演员设置">
            <span class="profile-avatar">${esc(state.profile.avatar)}</span>
            <span class="profile-name">${esc(state.profile.name)}</span>
            ${ART.icon("settings", 17)}
          </button>
        </div>
      </div>
    </header>`;
  }

  function renderFooter() {
    return `<footer class="site-footer">
      <div class="footer-card">
        <span class="footer-mark">${ART.icon("book", 20)}</span>
        <p>按外研新交际英语（2024）二年级上、下册 12 个单元主题与核心语言点原创设计。角色对白、知识讲解与插图均为原创；人声采用美式神经语音与母带处理，环境声为程序合成。外研社另有《新标准英语》等版本，请以孩子课本版权页与目录为准。</p>
      </div>
    </footer>`;
  }

  function renderEpisodeCard(unitId) {
    const unit = UNIT_MAP.get(unitId);
    const story = STORY_UNITS[unitId];
    const explored = isExplored(unitId);
    const count = masteryCount(unitId);
    const status = count === 4 ? "四枚徽章全掌握" : explored ? `已点亮 ${count}/4 枚徽章` : "等待开演";
    return `<a class="episode-card ${explored ? "is-explored" : ""}" href="#/episode/${unit.id}" style="--unit-accent:${esc(
      unit.accent
    )};--unit-soft:${esc(unit.accentSoft)}">
      <div class="episode-card-art">
        ${ART.unitScene(unit, { className: "episode-card-svg" })}
        <span class="episode-number">第 ${story.episode} 集</span>
        <span class="episode-volume">${esc(unit.volLabel.replace("二年级", ""))} · Unit ${unit.number}</span>
      </div>
      <div class="episode-card-body">
        <div class="episode-card-top">
          <span class="station-chip">${unit.badge} ${esc(unit.station)}</span>
          ${masteryDots(unitId)}
        </div>
        <h3>${esc(story.storyTitle)}</h3>
        <p class="episode-card-en">${esc(story.storyEn)}</p>
        <p class="episode-card-focus">${esc(story.knowledge[0].focus.en)}</p>
        <div class="episode-card-foot">
          <span class="episode-status">${esc(status)}</span>
          <span class="round-arrow" aria-hidden="true">${ART.icon("arrowRight", 18)}</span>
        </div>
      </div>
    </a>`;
  }

  function renderEpisodeGrid() {
    const filtered =
      homeFilter === "all" ? UNITS : UNITS.filter((unit) => unit.vol === homeFilter);
    return filtered.map((unit) => renderEpisodeCard(unit.id)).join("");
  }

  function filterPills() {
    const items = [
      { id: "all", label: "全部 12 集" },
      { id: "2A", label: "二年级上册" },
      { id: "2B", label: "二年级下册" }
    ];
    return `<div class="filter-pills" role="group" aria-label="按学期筛选">
      ${items
        .map(
          (item) =>
            `<button type="button" class="filter-pill ${homeFilter === item.id ? "is-active" : ""}" data-action="set-filter" data-filter="${
              item.id
            }" aria-pressed="${homeFilter === item.id}">${esc(item.label)}</button>`
        )
        .join("")}
    </div>`;
  }

  function renderHome() {
    const recId = recommendUnitId();
    const recUnit = UNIT_MAP.get(recId);
    const recStory = STORY_UNITS[recId];
    const stats = overallStats();
    appEl.innerHTML = `${renderHeader("home")}
      <main id="main-content" class="site-main home-page">
        <section class="hero-shell">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span>外研新交际英语 · 二年级 12 个故事剧场</div>
            <h1>先走进故事，<br /><em>再开口说英语。</em></h1>
            <p class="hero-lead">不是刷题，是每一集都能“听懂剧情、拆开表达、轮到你上场”。啵啵和伙伴们把课本里的句子，演成孩子想追下去的小故事。</p>
            <div class="hero-actions">
              <button type="button" class="button button-primary button-large" data-action="start-mode" data-unit="${recId}" data-mode="short">
                ${ART.icon("play", 19)}<span><strong>5 分钟 · 微剧场</strong><small>听故事 + 1 个锦囊 + 1 次回应</small></span>
              </button>
              <a class="button button-secondary button-large" href="#/episodes">
                ${ART.icon("map", 19)}<span><strong>逛 12 集地图</strong><small>按课本单元自由选</small></span>
              </a>
            </div>
            <div class="hero-trust" aria-label="产品特点">
              <span>${ART.icon("check", 15)}美式多角色配音</span>
              <span>${ART.icon("check", 15)}无倒计时与排名</span>
              <span>${ART.icon("check", 15)}录音可选</span>
              <span>${ART.icon("check", 15)}进度只存本机</span>
            </div>
          </div>
          <div class="hero-stage">
            <div class="hero-orbit orbit-a" aria-hidden="true">🎭</div>
            <div class="hero-orbit orbit-b" aria-hidden="true">🎧</div>
            <article class="hero-recommend-card" style="--unit-accent:${esc(recUnit.accent)};--unit-soft:${esc(recUnit.accentSoft)}">
              <div class="hero-recommend-art">
                ${ART.unitScene(recUnit, { className: "hero-recommend-svg" })}
                <div class="hero-art-badges">
                  <span class="badge badge-ink">今日推荐 · 第 ${recStory.episode} 集</span>
                  <span class="badge badge-paper">${esc(recUnit.volLabel.replace("二年级", ""))} · Unit ${recUnit.number}</span>
                </div>
              </div>
              <div class="hero-recommend-body">
                <div class="hero-card-kicker"><span>${recUnit.badge} ${esc(recUnit.station)}</span><span>${esc(recUnit.englishTitle)}</span></div>
                <h2>${esc(recStory.storyTitle)}</h2>
                <p>${esc(recStory.hook)}</p>
                <div class="hero-key-line">
                  <span>本集核心表达</span>
                  <strong>${esc(recStory.knowledge[0].focus.en)}</strong>
                  <small>${esc(recStory.knowledge[0].focus.zh)}</small>
                </div>
                <div class="hero-card-actions">
                  <button type="button" class="button button-primary" data-action="start-mode" data-unit="${recId}" data-mode="short">${ART.icon(
                    "play",
                    17
                  )}开始 5 分钟</button>
                  <button type="button" class="button button-ghost" data-action="start-mode" data-unit="${recId}" data-mode="long">15 分钟完整场 ${ART.icon(
                    "arrowRight",
                    17
                  )}</button>
                  <a class="text-link" href="#/episode/${recId}">先看本集</a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section class="section-block act-section" aria-labelledby="acts-title">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>三幕式情景剧场</div>
              <h2 id="acts-title">不是纯做题，是把英语用进剧情里。</h2>
            </div>
            <p>每一幕都为下一步服务：先听懂发生了什么，再拆开关键表达，最后在冲突里做出回应。</p>
          </div>
          <div class="act-grid">
            <article class="act-card act-card-coral">
              <div class="act-number">01</div>
              <div class="act-icon">🎬</div>
              <div class="act-label">第一幕 · 情境剧场</div>
              <h3>先听完整故事</h3>
              <p>角色逐句对白、当前台词高亮，配场景环境声。结尾当一次“剧情侦探”，从动作、时间和情绪线索里读出没说出口的信息。</p>
              <div class="act-tags"><span>逐句精听</span><span>角色配音</span><span>因果推断</span></div>
            </article>
            <article class="act-card act-card-mint">
              <div class="act-number">02</div>
              <div class="act-icon">🔎</div>
              <div class="act-label">第二幕 · 声音侦探笔记</div>
              <h3>把知识讲透再动手</h3>
              <p>每集 3 张知识锦囊：核心公式、正误对比、常见坑，再配一个轻量操作——拼句、分类、配对或排序，让规则马上“动起来”。</p>
              <div class="act-tags"><span>公式卡</span><span>正误对比</span><span>动手练习</span></div>
            </article>
            <article class="act-card act-card-yellow">
              <div class="act-number">03</div>
              <div class="act-icon">🎤</div>
              <div class="act-label">第三幕 · 轮到你上场</div>
              <h3>在剧情里做选择</h3>
              <p>角色的回应会跟着你的选择变化：先理解处境，再选合适的表达，最后用 2–3 句话完成自己的开口任务。录音可选，自评完成。</p>
              <div class="act-tags"><span>分支对话</span><span>礼貌与逻辑</span><span>迁移表达</span></div>
            </article>
          </div>
        </section>

        <section class="section-block episodes-home" id="episodes" aria-labelledby="episodes-title">
          <div class="section-heading">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>外研新交际 · 二年级上下册</div>
              <h2 id="episodes-title">12 集情景剧场地图</h2>
              <p>每集围绕一个课本单元，故事完全原创；点开就能先看剧情、知识地图和今晚的家长陪玩卡。</p>
            </div>
            <div class="section-heading-side">
              ${filterPills()}
              <div class="home-progress-pill">已探索 <strong>${stats.explored}</strong>/12 · 全掌握 <strong>${stats.mastered}</strong>/12</div>
            </div>
          </div>
          <div class="episode-grid">${renderEpisodeGrid()}</div>
        </section>

        <section class="section-block parent-banner" aria-labelledby="parent-banner-title">
          <div class="parent-banner-art">
            ${ART.popo({ mood: "cheer", className: "parent-popo" })}
            <div class="parent-banner-quote">“今晚不用会英语，也能陪孩子演 3 分钟。”</div>
          </div>
          <div class="parent-banner-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span>给家长的共学台</div>
            <h2 id="parent-banner-title">只聊一句，也能把英语带回家。</h2>
            <p>每集都有一张“30 秒讲清 + 三步共学 + 一个生活任务”的陪玩卡。不抽背、不排名，先接住孩子的表达，再自然示范。</p>
            <div class="parent-mini-focus">
              <span>今晚推荐 · ${esc(recStory.storyTitle)}</span>
              <strong>${esc(recStory.parent.focus.en)}</strong>
              <small>${esc(recStory.parent.ask)}</small>
            </div>
            <div class="button-row">
              <button type="button" class="button button-primary" data-action="open-parent-unit" data-unit="${recId}">${ART.icon(
                "parent",
                18
              )}打开今晚 3 分钟陪玩卡</button>
              <a class="button button-ghost" href="#/parent">看成长记录 ${ART.icon("arrowRight", 17)}</a>
            </div>
          </div>
        </section>
        ${renderFooter()}
      </main>`;
  }

  function renderEpisodes() {
    const stats = overallStats();
    appEl.innerHTML = `${renderHeader("episodes")}
      <main id="main-content" class="site-main inner-page">
        <section class="page-intro">
          <div>
            <div class="eyebrow"><span class="eyebrow-dot"></span>二年级上、下册 · 12 个主题单元</div>
            <h1>选一集，今天开演。</h1>
            <p>上册 6 集 + 下册 6 集。每集都有一条完整故事线、3 张知识锦囊、多轮分支对话与一张可收藏的明信片。</p>
          </div>
          <div class="intro-stats">
            <div><strong>${stats.explored}<small>/12</small></strong><span>已探索剧集</span></div>
            <div><strong>${stats.mastered}<small>/12</small></strong><span>四徽章全掌握</span></div>
            <div><strong>${stats.minutes}<small> 分钟</small></strong><span>累计情景练习</span></div>
          </div>
        </section>
        <div class="list-toolbar">
          ${filterPills()}
          <span class="toolbar-note">${ART.icon("lightbulb", 17)}第一次玩，推荐先选 5 分钟微剧场。</span>
        </div>
        <div class="episode-grid episode-grid-full">${renderEpisodeGrid()}</div>
        ${renderFooter()}
      </main>`;
  }

  function renderModeCard(unitId, modeId) {
    const story = STORY_UNITS[unitId];
    const mode = MODES[modeId];
    const done = Boolean(unitProgress(unitId).modes[modeId] && unitProgress(unitId).modes[modeId].done);
    const isLong = modeId === "long";
    const bullets = isLong
      ? ["证据型剧情侦探", "3 张知识锦囊 + 3 个动手练习", "3 轮分支回应", "3 句迁移表达与自评"]
      : ["完整听一幕对白", "1 张知识锦囊 + 1 个动手练习", "1 轮分支回应", "2 句开口任务与自评"];
    return `<article class="mode-card ${isLong ? "mode-card-long" : "mode-card-short"} ${done ? "is-done" : ""}">
      <div class="mode-card-head">
        <span class="mode-duration">${mode.minutes}<small>分钟</small></span>
        <span class="mode-badge">${done ? "已完成 · 可重演" : isLong ? "沉浸完整场" : "轻量微剧场"}</span>
      </div>
      <h3>${esc(mode.label.replace(/^\d+\s*分钟\s*·\s*/, ""))}</h3>
      <p>${esc(mode.tagline)}</p>
      <ul class="mode-list">${bullets.map((item) => `<li>${ART.icon("check", 16)}<span>${esc(item)}</span></li>`).join("")}</ul>
      <button type="button" class="button ${isLong ? "button-dark" : "button-primary"} button-full" data-action="start-mode" data-unit="${unitId}" data-mode="${modeId}">
        ${ART.icon("play", 18)}${done ? "再演一次" : "开始开演"} · ${mode.minutes} 分钟
      </button>
    </article>`;
  }

  function renderEpisodePage(unitId) {
    const unit = UNIT_MAP.get(unitId);
    const story = STORY_UNITS[unitId];
    const progress = unitProgress(unitId);
    const cast = story.cast.filter((voiceId) => voiceId !== "narrator");
    const badges = badgeStates(unitId);
    const knowledge = story.knowledge
      .map(
        (card, index) => `<article class="knowledge-preview-card">
          <div class="knowledge-preview-top"><span class="tag tag-coral">锦囊 ${index + 1} · ${esc(card.tag)}</span>${audioPill(
            card.focus.en,
            card.focus.voice || "narrator",
            "听核心句",
            "audio-pill-small"
          )}</div>
          <h3>${esc(card.title)}</h3>
          <p class="knowledge-focus">${esc(card.focus.en)}</p>
          <p class="knowledge-lead">${esc(card.lead)}</p>
          <details class="knowledge-details">
            <summary>展开讲解摘要</summary>
            <p>${esc(card.body)}</p>
            <div class="mini-contrast">
              <span class="contrast-wrong">✕ ${esc(card.contrast.wrong)}</span>
              <span class="contrast-right">✓ ${esc(card.contrast.right)}</span>
            </div>
          </details>
        </article>`
      )
      .join("");
    const words = unit.words
      .map(
        (word) => `<button type="button" class="word-chip" data-action="play-audio" data-text="${esc(
          word.en
        )}" data-voice="narrator" data-slow="0" aria-label="听单词 ${esc(word.en)}">
          <span class="word-emoji" aria-hidden="true">${word.emoji}</span>
          <span><strong>${esc(word.en)}</strong><small>${esc(word.zh)}</small></span>
          ${ART.icon("volume", 15)}
        </button>`
      )
      .join("");
    appEl.innerHTML = `${renderHeader("episodes")}
      <main id="main-content" class="site-main inner-page episode-page">
        <a class="back-link" href="#/episodes">${ART.icon("arrowLeft", 17)} 返回 12 集地图</a>
        <section class="episode-hero" style="--unit-accent:${esc(unit.accent)};--unit-soft:${esc(unit.accentSoft)}">
          <div class="episode-hero-art">
            ${ART.unitScene(unit, { className: "episode-hero-svg" })}
            <div class="episode-hero-badges">
              <span class="badge badge-ink">第 ${story.episode} 集</span>
              <span class="badge badge-paper">${esc(unit.volLabel)} · Unit ${unit.number}</span>
            </div>
            <div class="ambience-chip">${ART.icon("ear", 16)} 场景环境声 · ${esc(story.ambienceLabel)}</div>
          </div>
          <div class="episode-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span>${esc(unit.station)} · ${esc(unit.englishTitle)}</div>
            <h1>${esc(story.storyTitle)}</h1>
            <p class="episode-en">${esc(story.storyEn)}</p>
            <p class="episode-hook">${esc(story.hook)}</p>
            <div class="episode-setting">${ART.icon("clock", 17)}<span>${esc(story.setting)}</span></div>
            <div class="goal-box"><span>本集带走</span><p>${esc(story.goal)}</p></div>
            <div class="cast-row">
              <span class="cast-label">本集演员</span>
              <div class="cast-list">${cast
                .map(
                  (voiceId) =>
                    `<span class="cast-chip">${voiceAvatar(voiceId)}<span>${esc(VOICE[voiceId].name)}</span></span>`
                )
                .join("")}</div>
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>选择开演方式</div>
              <h2>同一个故事，两种沉浸深度</h2>
            </div>
            <div class="progress-summary-card">${masteryDots(unitId, true)}</div>
          </div>
          <div class="mode-grid">
            ${renderModeCard(unitId, "short")}
            ${renderModeCard(unitId, "long")}
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>三幕剧情路线</div>
              <h2>孩子会怎么走完这一集？</h2>
            </div>
          </div>
          <div class="journey-strip">
            <div class="journey-step"><span>第一幕</span><strong>情境剧场</strong><p>${story.lines.length} 句角色对白 · 剧情侦探</p></div>
            <div class="journey-arrow">${ART.icon("arrowRight", 20)}</div>
            <div class="journey-step"><span>第二幕</span><strong>声音侦探笔记</strong><p>3 张知识锦囊 · 3 个动手练习</p></div>
            <div class="journey-arrow">${ART.icon("arrowRight", 20)}</div>
            <div class="journey-step"><span>第三幕</span><strong>轮到你上场</strong><p>${story.branches.length} 轮分支 · ${story.final.lines.length} 句开口</p></div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>先看知识地图</div>
              <h2>这一集，会把哪 3 个知识点讲透？</h2>
            </div>
          </div>
          <div class="knowledge-preview-grid">${knowledge}</div>
        </section>

        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>课本词块 · 点一下就能听</div>
              <h2>本集声音词块</h2>
            </div>
          </div>
          <div class="word-grid">${words}</div>
        </section>

        <section class="section-block parent-card-wide">
          <div class="parent-card-head">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>给家长的一张卡</div>
              <h2>今晚只陪 3 分钟，怎么聊？</h2>
            </div>
            <button type="button" class="button button-ghost" data-action="open-parent-unit" data-unit="${unitId}">完整家长共学台 ${ART.icon(
              "arrowRight",
              17
            )}</button>
          </div>
          <div class="parent-focus-grid">
            <div class="parent-focus-main">
              <span class="mini-label">今晚只聊这一句</span>
              <strong>${esc(story.parent.focus.en)}</strong>
              <small>${esc(story.parent.focus.zh)}</small>
              ${audioPill(story.parent.focus.en, story.parent.focus.voice || "narrator", "听示范")}
            </div>
            <div class="parent-tip-block"><span>30 秒讲清</span><p>${esc(story.parent.explain)}</p></div>
            <div class="parent-tip-block"><span>问孩子一句</span><p>${esc(story.parent.ask)}</p></div>
            <div class="parent-tip-block"><span>家里就能做</span><p>${esc(story.parent.practice)}</p></div>
            <div class="parent-tip-block parent-pitfall"><span>容易踩的小坑</span><p>${esc(story.parent.pitfall)}</p></div>
          </div>
        </section>

        <section class="episode-final-cta" style="--unit-accent:${esc(unit.accent)};--unit-soft:${esc(unit.accentSoft)}">
          <div>
            <span class="badge badge-paper">${unit.badge} ${esc(unit.station)}</span>
            <h2>${badges.every((badge) => badge.done) ? "这一集已经四徽章全掌握，随时可以重演。" : "准备好了吗？把故事演成你的英语。"}</h2>
          </div>
          <div class="button-row">
            <button type="button" class="button button-primary button-large" data-action="start-mode" data-unit="${unitId}" data-mode="short">${ART.icon(
              "play",
              18
            )}5 分钟微剧场</button>
            <button type="button" class="button button-dark button-large" data-action="start-mode" data-unit="${unitId}" data-mode="long">${ART.icon(
              "play",
              18
            )}15 分钟完整场</button>
          </div>
        </section>
        ${renderFooter()}
      </main>`;
  }

  function renderCollection() {
    const stats = overallStats();
    const badgeMeta = [
      { id: "story", label: "听故事", icon: "🎧", desc: "完整听完一集角色对白，并抓住剧情线索。" },
      { id: "knowledge", label: "懂知识", icon: "💡", desc: "完成一集 3 张知识锦囊和对应动手练习。" },
      { id: "express", label: "会表达", icon: "🎭", desc: "通过 3 轮分支回应，并完成 3 句开口任务。" },
      { id: "challenge", label: "敢挑战", icon: "🧭", desc: "完成证据型剧情推断和 15 分钟完整场。" }
    ];
    const badgeCards = badgeMeta
      .map((meta) => {
        const count = UNITS.filter((unit) =>
          badgeStates(unit.id).find((badge) => badge.id === meta.id).done
        ).length;
        return `<article class="badge-cabinet-card">
          <div class="cabinet-icon">${meta.icon}</div>
          <div class="cabinet-copy"><span>${esc(meta.label)}</span><strong>${count}<small>/12</small></strong></div>
          <p>${esc(meta.desc)}</p>
          <div class="cabinet-progress"><i style="width:${(count / 12) * 100}%"></i></div>
        </article>`;
      })
      .join("");
    const postcards = UNITS.map((unit) => {
      const story = STORY_UNITS[unit.id];
      const unlocked = isExplored(unit.id);
      const count = masteryCount(unit.id);
      const full = count === 4;
      return `<button type="button" class="postcard-card ${unlocked ? "is-unlocked" : "is-locked"} ${
        full ? "is-full" : ""
      }" data-action="open-postcard" data-unit="${unit.id}" aria-label="${
        unlocked ? `打开第 ${story.episode} 集明信片：${esc(story.storyTitle)}` : `第 ${story.episode} 集明信片尚未解锁`
      }">
        <div class="postcard-frame" style="--unit-accent:${esc(unit.accent)}">
          ${ART.postcardArt(unit)}
          <div class="postcard-stamp">${unit.badge}</div>
          ${
            unlocked
              ? `<div class="postcard-caption"><span>第 ${story.episode} 集</span><strong>${esc(
                  story.storyTitle
                )}</strong><small>${esc(unit.volLabel.replace("二年级", ""))} · Unit ${unit.number}</small></div>`
              : `<div class="postcard-lock">${ART.icon("lock", 25)}<span>完成任意一场即可收下</span></div>`
          }
        </div>
        <div class="postcard-meta">
          <span>${unlocked ? (full ? "四徽章全掌握" : `已点亮 ${count}/4 枚徽章`) : "等待开演"}</span>
          ${unlocked ? masteryDots(unit.id) : `<span class="postcard-lock-mini">${ART.icon("lock", 14)} 未解锁</span>`}
        </div>
      </button>`;
    }).join("");
    appEl.innerHTML = `${renderHeader("collection")}
      <main id="main-content" class="site-main inner-page collection-page">
        <section class="profile-hero">
          <div class="profile-hero-main">
            <div class="profile-big-avatar">${esc(state.profile.avatar)}</div>
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>我的剧场档案</div>
              <h1>${esc(state.profile.name)}的声芽岛收藏</h1>
              <p>每一集都有一张场景明信片。听过的故事、讲透的知识、做出的回应和开口的勇气，都会留在这里。</p>
            </div>
          </div>
          <button type="button" class="button button-ghost" data-action="edit-profile">${ART.icon("settings", 17)}修改称呼与头像</button>
        </section>
        <section class="collection-stats">
          <div class="collection-stat"><span>已探索</span><strong>${stats.explored}<small>/12 集</small></strong></div>
          <div class="collection-stat"><span>四徽章全掌握</span><strong>${stats.mastered}<small>/12 集</small></strong></div>
          <div class="collection-stat"><span>完成开口任务</span><strong>${stats.speaking}<small>/12 集</small></strong></div>
          <div class="collection-stat"><span>累计情景练习</span><strong>${stats.minutes}<small> 分钟</small></strong></div>
        </section>
        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>成长徽章柜</div>
              <h2>不是分数，是四种看得见的成长</h2>
            </div>
          </div>
          <div class="badge-cabinet">${badgeCards}</div>
        </section>
        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>场景明信片收藏墙</div>
              <h2>12 张明信片，等孩子一集一集点亮</h2>
            </div>
          </div>
          <div class="postcard-grid">${postcards}</div>
        </section>
        ${renderFooter()}
      </main>`;
  }

  function renderParentPage() {
    if (!parentUnitId || !STORY_UNITS[parentUnitId]) parentUnitId = recommendUnitId();
    const unit = UNIT_MAP.get(parentUnitId);
    const story = STORY_UNITS[parentUnitId];
    const stats = overallStats();
    const unitChips = UNITS.map(
      (item) =>
        `<button type="button" class="parent-unit-chip ${item.id === parentUnitId ? "is-active" : ""}" data-action="set-parent-unit" data-unit="${
          item.id
        }"><span>${STORY_UNITS[item.id].episode}</span>${esc(STORY_UNITS[item.id].storyTitle)}</button>`
    ).join("");
    const masteryRows = UNITS.map((item) => {
      const storyItem = STORY_UNITS[item.id];
      const badges = badgeStates(item.id);
      const count = masteryCount(item.id);
      return `<button type="button" class="parent-unit-row ${item.id === parentUnitId ? "is-active" : ""}" data-action="set-parent-unit" data-unit="${
        item.id
      }">
        <div class="parent-row-title"><span>第 ${storyItem.episode} 集 · ${esc(item.volLabel.replace("二年级", ""))} U${item.number}</span><strong>${esc(
          storyItem.storyTitle
        )}</strong></div>
        <div class="parent-row-badges">${badges
          .map(
            (badge) =>
              `<span class="parent-badge-chip ${badge.done ? "is-done" : ""}" title="${esc(badge.desc)}">${badge.icon} ${esc(
                badge.label
              )}</span>`
          )
          .join("")}</div>
        <span class="parent-row-status">${count}/4</span>
      </button>`;
    }).join("");
    const sessions = state.sessions
      .slice()
      .sort((a, b) => Number(b.at) - Number(a.at))
      .slice(0, 6);
    const sessionRows = sessions.length
      ? sessions
          .map((item) => {
            const unitItem = UNIT_MAP.get(item.unitId);
            const storyItem = STORY_UNITS[item.unitId];
            if (!unitItem || !storyItem) return "";
            return `<li class="session-row">
              <span class="session-date">${esc(formatDate(item.at))}</span>
              <span class="session-main"><strong>第 ${storyItem.episode} 集 · ${esc(storyItem.storyTitle)}</strong><small>${
                MODES[item.mode] ? esc(MODES[item.mode].label) : esc(item.mode)
              } · ${esc(formatSeconds(item.seconds))}</small></span>
              <span class="session-unit">${unitItem.badge}</span>
            </li>`;
          })
          .join("")
      : `<li class="session-empty">还没有演出记录。完成任意一场 5 分钟微剧场后，这里会自动出现温和的成长记录。</li>`;
    appEl.innerHTML = `${renderHeader("parent")}
      <main id="main-content" class="site-main inner-page parent-page">
        <section class="page-intro parent-intro">
          <div>
            <div class="eyebrow"><span class="eyebrow-dot"></span>家长共学台 · 不排名，不贴标签</div>
            <h1>今晚只陪 3 分钟，<br />也能把英语用得起来。</h1>
            <p>不需要您英语很流利。照着“先听示范 → 问一句 → 做个小任务”走，孩子说错时只修一个点，先接住表达，再自然示范。</p>
          </div>
          <div class="intro-stats">
            <div><strong>${stats.explored}<small>/12</small></strong><span>已探索剧集</span></div>
            <div><strong>${stats.weeklyMinutes}<small> 分钟</small></strong><span>近 7 天情景练习</span></div>
            <div><strong>${stats.speaking}<small>/12</small></strong><span>完成开口任务</span></div>
          </div>
        </section>

        <section class="section-block parent-now-section">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>今晚 3 分钟 · 单元速查</div>
              <h2>先选孩子最近在学的一集</h2>
            </div>
          </div>
          <div class="parent-unit-scroller">${unitChips}</div>
          <article class="parent-tonight-card" style="--unit-accent:${esc(unit.accent)};--unit-soft:${esc(unit.accentSoft)}">
            <div class="tonight-art">
              ${ART.unitScene(unit, { className: "tonight-svg", fit: "meet" })}
              <div class="tonight-art-caption"><span>第 ${story.episode} 集</span><strong>${esc(story.storyTitle)}</strong></div>
            </div>
            <div class="tonight-copy">
              <div class="tonight-top"><span class="badge badge-ink">${unit.badge} ${esc(unit.station)}</span><span class="tonight-mode">${esc(
                unit.volLabel
              )} · Unit ${unit.number}</span></div>
              <div class="tonight-focus">
                <span class="mini-label">今晚只聊这一句</span>
                <strong>${esc(story.parent.focus.en)}</strong>
                <small>${esc(story.parent.focus.zh)}</small>
                ${audioPill(story.parent.focus.en, story.parent.focus.voice || "narrator", "听示范")}
              </div>
              <div class="tonight-steps">
                <div class="tonight-step"><span>01</span><div><strong>30 秒讲清</strong><p>${esc(story.parent.explain)}</p></div></div>
                <div class="tonight-step"><span>02</span><div><strong>问孩子一句</strong><p>${esc(story.parent.ask)}</p></div></div>
                <div class="tonight-step"><span>03</span><div><strong>家里就能做</strong><p>${esc(story.parent.practice)}</p></div></div>
              </div>
              <div class="tonight-notes">
                <div class="tonight-note pitfall"><span>容易踩的小坑</span><p>${esc(story.parent.pitfall)}</p></div>
                <div class="tonight-note praise"><span>夸具体，不空夸</span><p>${esc(story.parent.praise)}</p></div>
              </div>
              <div class="button-row">
                <button type="button" class="button button-primary" data-action="start-mode" data-unit="${parentUnitId}" data-mode="short">${ART.icon(
                  "play",
                  17
                )}让孩子演 5 分钟</button>
                <button type="button" class="button button-dark" data-action="start-mode" data-unit="${parentUnitId}" data-mode="long">15 分钟完整场</button>
                <a class="button button-ghost" href="#/episode/${parentUnitId}">看本集详情</a>
              </div>
            </div>
          </article>
        </section>

        <section class="section-block">
          <div class="section-heading compact">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>成长小报</div>
              <h2>12 集掌握概览</h2>
            </div>
            <div class="report-meta">全掌握 ${stats.mastered}/12 · 累计 ${stats.minutes} 分钟</div>
          </div>
          <div class="parent-growth-layout">
            <div class="parent-unit-list">${masteryRows}</div>
            <aside class="parent-side-panel">
              <div class="side-panel-block">
                <div class="side-panel-head"><h3>最近演出</h3><span>${state.sessions.length} 场</span></div>
                <ul class="session-list">${sessionRows}</ul>
              </div>
              <div class="side-panel-block">
                <div class="side-panel-head"><h3>给家长的温和提醒</h3><span>共学原则</span></div>
                <ul class="gentle-list">
                  <li>孩子答错时，先问“你想再听一遍，还是请线索帮忙？”</li>
                  <li>录音没有评分，也不上传；不想录可以直接大声说。</li>
                  <li>5 分钟结束就可以停，不追加抽背。</li>
                  <li>只描述具体进步，不贴“英语好/差”的标签。</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section class="section-block parent-tools-section">
          <div class="tools-card">
            <div>
              <div class="eyebrow"><span class="eyebrow-dot"></span>本机工具</div>
              <h2>导出、打印或重新开始</h2>
              <p>所有记录只保存在当前浏览器。导出文件仅包含称呼、进度与练习时长，不包含录音。</p>
            </div>
            <div class="button-row">
              <button type="button" class="button button-ghost" data-action="export-data">${ART.icon("download", 17)}导出学习档案</button>
              <button type="button" class="button button-ghost" data-action="print-page">${ART.icon("print", 17)}打印成长小报</button>
              <button type="button" class="button button-danger-ghost" data-action="reset-request">${ART.icon("reset", 17)}重置学习进度</button>
            </div>
          </div>
          <div class="curriculum-note">
            <strong>教材与配音说明</strong>
            <p>${esc(DATA.versionNote)} 对白采用 9 种美式英语神经语音（主要角色为 Multilingual 对话神经语音），按 13 个角色与关键词情绪配置表演节奏；人声保持干净干声，不叠加短延迟或人工混响，避免金属梳状滤波与电流音；再经安全低通、去刺 EQ、齿音控制、压缩与两遍线性响度母带处理。环境声为程序合成的 24 秒无缝立体声场景循环，场景插图为原创高保真 3D 绘本画面。</p>
          </div>
        </section>
        ${renderFooter()}
      </main>`;
  }

  function modalShell(content, labelledBy) {
    return `<div class="modal-backdrop" data-action="modal-backdrop">
      <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="${labelledBy}">
        ${content}
      </section>
    </div>`;
  }

  function renderSettingsModal() {
    if (!modalState || modalState.type !== "settings") return;
    const draft = modalState.draft;
    modalRoot.innerHTML = modalShell(
      `<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭设置">${ART.icon("close", 20)}</button>
      <div class="modal-kicker">${ART.icon("settings", 18)} 小演员设置</div>
      <h2 id="settings-title">把剧场调成你喜欢的样子</h2>
      <div class="form-field">
        <label for="profile-name">怎么称呼你？</label>
        <input id="profile-name" type="text" maxlength="12" value="${esc(draft.name)}" autocomplete="off" placeholder="例如：米娅" />
      </div>
      <div class="form-field">
        <span class="field-label">选一个头像</span>
        <div class="avatar-options">
          ${AVATARS.map(
            (avatar) =>
              `<button type="button" class="avatar-option ${draft.avatar === avatar ? "is-active" : ""}" data-action="pick-avatar" data-avatar="${avatar}" aria-pressed="${
                draft.avatar === avatar
              }">${avatar}</button>`
          ).join("")}
        </div>
      </div>
      <div class="toggle-list">
        <button type="button" class="toggle-row" data-action="modal-toggle" data-setting="sound" aria-pressed="${draft.sound}">
          <span><strong>对白与音效</strong><small>关闭后仍可看字幕、读知识卡和做互动</small></span><i class="${draft.sound ? "is-on" : ""}"></i>
        </button>
        <button type="button" class="toggle-row" data-action="modal-toggle" data-setting="ambience" aria-pressed="${draft.ambience}">
          <span><strong>场景环境声</strong><small>播放整幕对白时，轻轻铺一层符合场景的环境音</small></span><i class="${draft.ambience ? "is-on" : ""}"></i>
        </button>
        <button type="button" class="toggle-row" data-action="modal-toggle" data-setting="reducedMotion" aria-pressed="${draft.reducedMotion}">
          <span><strong>减少动效</strong><small>关闭彩纸、旋转与过渡动画，画面更安静</small></span><i class="${draft.reducedMotion ? "is-on" : ""}"></i>
        </button>
      </div>
      <div class="modal-actions">
        <button type="button" class="button button-ghost" data-action="close-modal">先不修改</button>
        <button type="button" class="button button-primary" data-action="save-settings">${ART.icon("check", 17)}保存设置</button>
      </div>
      <div class="modal-danger">
        <span>想清空全部学习记录？</span>
        <button type="button" class="text-button danger" data-action="reset-request">重置学习进度</button>
      </div>`,
      "settings-title"
    );
  }

  function openSettingsModal() {
    lastFocusedElement = document.activeElement;
    modalState = {
      type: "settings",
      draft: {
        name: state.profile.name,
        avatar: state.profile.avatar,
        sound: state.settings.sound,
        ambience: state.settings.ambience,
        reducedMotion: state.settings.reducedMotion
      }
    };
    document.body.classList.add("modal-open");
    renderSettingsModal();
    const input = document.getElementById("profile-name");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  function openExitModal() {
    lastFocusedElement = document.activeElement;
    AUDIO.pauseDialogue();
    modalState = { type: "exit" };
    document.body.classList.add("modal-open");
    modalRoot.innerHTML = modalShell(
      `<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">${ART.icon("close", 20)}</button>
      <div class="modal-kicker">${ART.icon("play", 18)} 暂时离场</div>
      <h2 id="exit-title">要离开这场演出吗？</h2>
      <p class="modal-copy">已经听完的台词、做完的知识互动和选对的回应都会保存在本机。下次还可以继续收集这一集的徽章。</p>
      <div class="modal-actions">
        <button type="button" class="button button-ghost" data-action="close-modal">继续演出</button>
        <button type="button" class="button button-primary" data-action="confirm-exit">离开剧场</button>
      </div>`,
      "exit-title"
    );
  }

  function renderResetModal() {
    if (!modalState || modalState.type !== "reset") return;
    modalRoot.innerHTML = modalShell(
      `<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">${ART.icon("close", 20)}</button>
      <div class="modal-kicker">${ART.icon("lock", 18)} 家长确认</div>
      <h2 id="reset-title">重置全部学习进度？</h2>
      <p class="modal-copy">12 集的徽章、明信片和演出记录会清空；称呼、头像和声音设置会保留。为了确认是家长操作，请先算出 <strong>8 × 7 = ?</strong></p>
      <form class="gate-form" data-form="reset" novalidate>
        <label for="gate-answer">8 × 7 =</label>
        <input id="gate-answer" type="text" inputmode="numeric" autocomplete="off" placeholder="输入答案" value="${esc(
          modalState.answer || ""
        )}" />
        <button type="submit" class="button button-danger">确认重置</button>
      </form>
      ${modalState.error ? `<p class="form-error" role="alert">${esc(modalState.error)}</p>` : ""}
      <div class="modal-actions"><button type="button" class="button button-ghost" data-action="close-modal">取消，保留进度</button></div>`,
      "reset-title"
    );
    const input = document.getElementById("gate-answer");
    if (input) input.focus();
  }

  function openResetModal() {
    lastFocusedElement = document.activeElement;
    modalState = { type: "reset", answer: "", error: "" };
    document.body.classList.add("modal-open");
    renderResetModal();
  }

  function closeModal() {
    modalRoot.innerHTML = "";
    modalState = null;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      try {
        lastFocusedElement.focus({ preventScroll: true });
      } catch (_) {}
    }
    lastFocusedElement = null;
  }

  function submitResetGate() {
    if (!modalState || modalState.type !== "reset") return;
    const input = document.getElementById("gate-answer");
    const answer = input ? input.value.trim() : "";
    if (answer !== "56") {
      modalState.answer = answer;
      modalState.error = "还差一点：8 × 7 = 8 × 5 + 8 × 2，再算一次。";
      renderResetModal();
      return;
    }
    const base = freshState();
    state.progress = base.progress;
    state.sessions = [];
    saveState();
    closeModal();
    showToast("学习进度已重置，称呼和设置保留。", "success");
    renderCurrentView();
  }

  function exportData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: state.profile,
      settings: state.settings,
      progress: state.progress,
      sessions: state.sessions,
      note: "本文件只含本机学习进度与练习时长，不含录音或账号信息。"
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `声芽岛-学习档案-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("学习档案已导出到本机。", "success");
  }

  function printPostcard() {
    document.body.classList.add("printing-postcard");
    const cleanup = () => {
      document.body.classList.remove("printing-postcard");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    setTimeout(cleanup, 1500);
  }

  function navigate(path) {
    const target = `#/${String(path).replace(/^#?\/?/, "")}`;
    if (location.hash === target) handleRoute();
    else location.hash = target;
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts[0] === "episode" && STORY_UNITS[parts[1]]) {
      return { name: "episode", unitId: parts[1] };
    }
    if (parts[0] === "play" && STORY_UNITS[parts[1]] && MODES[parts[2]]) {
      return { name: "play", unitId: parts[1], mode: parts[2] };
    }
    if (["home", "episodes", "collection", "parent"].includes(parts[0])) {
      return { name: parts[0] };
    }
    return { name: "home" };
  }

  function renderCurrentView() {
    if (route.name === "home") renderHome();
    else if (route.name === "episodes") renderEpisodes();
    else if (route.name === "episode") renderEpisodePage(route.unitId);
    else if (route.name === "collection") renderCollection();
    else if (route.name === "parent") renderParentPage();
    else if (route.name === "play") renderPlayer();
  }

  function handleRoute() {
    const next = parseRoute();
    const enteringNewPlay =
      next.name === "play" &&
      (!session || session.unitId !== next.unitId || session.mode !== next.mode || route.name !== "play");
    AUDIO.stop();
    if (session) cleanupSession();
    if (confettiRoot) confettiRoot.innerHTML = "";
    closeModal();
    route = next;
    document.body.dataset.route = route.name;
    if (route.name === "play") {
      session = createSession(route.unitId, route.mode);
      renderPlayer();
    } else {
      session = null;
      renderCurrentView();
    }
    if (enteringNewPlay) touchUnit(route.unitId);
    window.scrollTo(0, 0);
  }

  function updateSoundButtonUI() {
    const on = state.settings.sound;
    document.querySelectorAll("[data-sound-toggle]").forEach((button) => {
      button.classList.toggle("is-off", !on);
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-label", on ? "关闭声音" : "打开声音");
      const label = button.querySelector(".sound-toggle-label");
      if (label) label.textContent = on ? "声音开" : "声音关";
    });
  }

  function toggleSound() {
    state.settings.sound = !state.settings.sound;
    AUDIO.setEnabled(state.settings.sound);
    if (!state.settings.sound && session && route.name === "play") {
      session.storyPlaying = false;
      session.storyPaused = false;
      session.currentLine = -1;
      const step = currentStep();
      if (step && step.type === "story") {
        updateStoryLineUI(-1);
        updateStoryControls();
      }
      if (session.finalState) session.finalState.playingAll = false;
      if (step && step.type === "final") renderPlayer();
    }
    saveState();
    updateSoundButtonUI();
    showToast(state.settings.sound ? "声音已打开。" : "声音已关闭，字幕和互动仍可继续。", "info");
  }

  function resetSessionPlayback() {
    AUDIO.stop();
    stopRecording(false);
    stopPreviewAudio();
  }

  // PLAYER_ENGINE

  function init() {
    AUDIO.setEnabled(state.settings.sound);
    AUDIO.setAmbienceEnabled(state.settings.ambience);
    document.body.classList.toggle("reduce-motion", state.settings.reducedMotion);
    if (!location.hash) {
      history.replaceState(null, "", "#/home");
    }
    route = parseRoute();
    if (route.name === "play") {
      session = createSession(route.unitId, route.mode);
      renderPlayer();
    } else {
      renderCurrentView();
    }
    appEl.addEventListener("click", handleDelegatedClick);
    modalRoot.addEventListener("click", handleDelegatedClick);
    modalRoot.addEventListener("input", handleModalInput);
    modalRoot.addEventListener("submit", handleModalSubmit);
    window.addEventListener("hashchange", handleRoute);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modalState) {
        event.preventDefault();
        closeModal();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && session && route.name === "play") {
        AUDIO.pauseDialogue();
      }
    });
  }

  function handleModalInput(event) {
    if (!modalState) return;
    if (modalState.type === "settings" && event.target.id === "profile-name") {
      modalState.draft.name = event.target.value.slice(0, 12);
    } else if (modalState.type === "reset" && event.target.id === "gate-answer") {
      modalState.answer = event.target.value;
    }
  }

  function handleModalSubmit(event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    if (form.dataset.form === "reset") submitResetGate();
  }

  function handleDelegatedClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "modal-backdrop" && event.target !== target) return;

    if (action === "play-audio") {
      event.preventDefault();
      const text = target.dataset.text || "";
      const voice = target.dataset.voice || "narrator";
      const slow = target.dataset.slow === "1";
      if (!state.settings.sound) {
        showToast("声音目前是关闭的，可在右上角打开。", "info");
        return;
      }
      AUDIO.playText(text, { voice, slow });
      target.classList.add("is-speaking");
      setTimeout(() => target.classList.remove("is-speaking"), 900);
      return;
    }

    if (action === "toggle-sound") {
      toggleSound();
      return;
    }
    if (action === "open-settings" || action === "edit-profile") {
      openSettingsModal();
      return;
    }
    if (action === "close-modal") {
      closeModal();
      return;
    }
    if (action === "modal-backdrop") {
      closeModal();
      return;
    }
    if (action === "pick-avatar" && modalState && modalState.type === "settings") {
      modalState.draft.avatar = target.dataset.avatar;
      const nameInput = document.getElementById("profile-name");
      if (nameInput) modalState.draft.name = nameInput.value.slice(0, 12);
      renderSettingsModal();
      return;
    }
    if (action === "modal-toggle" && modalState && modalState.type === "settings") {
      const key = target.dataset.setting;
      modalState.draft[key] = !modalState.draft[key];
      const nameInput = document.getElementById("profile-name");
      if (nameInput) modalState.draft.name = nameInput.value.slice(0, 12);
      renderSettingsModal();
      return;
    }
    if (action === "save-settings" && modalState && modalState.type === "settings") {
      const nameInput = document.getElementById("profile-name");
      const draft = modalState.draft;
      draft.name = (nameInput ? nameInput.value : draft.name).trim().slice(0, 12) || "小演员";
      state.profile.name = draft.name;
      state.profile.avatar = draft.avatar;
      state.settings.sound = Boolean(draft.sound);
      state.settings.ambience = Boolean(draft.ambience);
      state.settings.reducedMotion = Boolean(draft.reducedMotion);
      AUDIO.setEnabled(state.settings.sound);
      AUDIO.setAmbienceEnabled(state.settings.ambience);
      document.body.classList.toggle("reduce-motion", state.settings.reducedMotion);
      saveState();
      closeModal();
      renderCurrentView();
      showToast("设置已保存。", "success");
      return;
    }
    if (action === "reset-request") {
      openResetModal();
      return;
    }
    if (action === "export-data") {
      exportData();
      return;
    }
    if (action === "print-page") {
      window.print();
      return;
    }
    if (action === "set-filter") {
      homeFilter = target.dataset.filter || "all";
      renderCurrentView();
      return;
    }
    if (action === "start-mode") {
      AUDIO.playSfx("page");
      navigate(`/play/${target.dataset.unit}/${target.dataset.mode}`);
      return;
    }
    if (action === "open-parent-unit") {
      parentUnitId = target.dataset.unit || recommendUnitId();
      navigate("/parent");
      return;
    }
    if (action === "set-parent-unit") {
      const scroll = window.scrollY;
      parentUnitId = target.dataset.unit || recommendUnitId();
      renderParentPage();
      window.scrollTo(0, scroll);
      return;
    }
    if (action === "open-postcard") {
      const unitId = target.dataset.unit;
      if (isExplored(unitId)) navigate(`/episode/${unitId}`);
      else showToast("先完成任意一场微剧场或完整场，就能收下这张明信片。", "info");
      return;
    }
    if (action === "exit-player") {
      if (session && !session.finished) openExitModal();
      else if (session) navigate(`/episode/${session.unitId}`);
      return;
    }
    if (action === "confirm-exit") {
      const unitId = session ? session.unitId : recommendUnitId();
      closeModal();
      navigate(`/episode/${unitId}`);
      return;
    }

    if (handlePlayerAction(action, target, event)) return;
  }

  function buildSteps(story, mode) {
    const knowledge = mode === "long" ? story.knowledge : story.knowledge.slice(0, 1);
    const branches = mode === "long" ? story.branches : story.branches.slice(0, 1);
    return [
      { type: "story", act: 0, label: "第一幕 · 情境剧场" },
      { type: "detective", act: 0, label: mode === "short" ? "剧情速探" : "剧情侦探" },
      ...knowledge.map((card, index) => ({
        type: "learn",
        act: 1,
        label: `知识锦囊 ${index + 1}`,
        knowledgeId: card.id
      })),
      ...branches.map((branch, index) => ({
        type: "branch",
        act: 2,
        label: `轮到你上场 ${index + 1}`,
        branchId: branch.id
      })),
      { type: "final", act: 2, label: "开口任务" },
      { type: "summary", act: 2, label: "本场谢幕" }
    ];
  }

  function getFinalLines(targetSession = session) {
    if (!targetSession) return [];
    const final = targetSession.story.final;
    if (targetSession.mode === "short") {
      const indexes = Array.isArray(final.shortLines) && final.shortLines.length ? final.shortLines : [0, 1];
      return indexes.map((index) => final.lines[index]).filter(Boolean);
    }
    return final.lines.slice();
  }

  function createSession(unitId, mode) {
    const story = STORY_UNITS[unitId];
    const progress = unitProgress(unitId);
    const newSession = {
      unitId,
      mode,
      story,
      steps: buildSteps(story, mode),
      stepIndex: 0,
      startedAt: Date.now(),
      finished: false,
      summaryRecorded: false,
      seconds: 0,
      storyDone: Boolean(progress.story),
      heard: new Set(progress.story ? story.lines.map((_, index) => index) : []),
      currentLine: -1,
      slow: false,
      storyPlaying: false,
      storyPaused: false,
      detectiveSelected: new Set(),
      detectiveState: "idle",
      detectiveAttempts: 0,
      learnRevealed: false,
      learnId: "",
      practice: null,
      branchState: null,
      finalState: null,
      __disposed: false
    };
    prepareStepState(newSession, 0);
    return newSession;
  }

  function currentStep(targetSession = session) {
    if (!targetSession) return null;
    return targetSession.steps[targetSession.stepIndex] || null;
  }

  function initPractice(card, unitId) {
    const practice = card.practice;
    const seed = `${unitId}:${card.id}:${session.mode}`;
    if (practice.type === "sequence") {
      return {
        type: "sequence",
        solved: false,
        error: "",
        lastWhy: "",
        attempts: 0,
        order: seededShuffle(
          practice.tokens.map((_, index) => index),
          seed
        ),
        placed: []
      };
    }
    if (practice.type === "order") {
      return {
        type: "order",
        solved: false,
        error: "",
        lastWhy: "",
        attempts: 0,
        order: seededShuffle(
          practice.items.map((item) => item.id),
          seed
        ),
        placed: []
      };
    }
    if (practice.type === "classify") {
      return {
        type: "classify",
        solved: false,
        error: "",
        lastWhy: "",
        attempts: 0,
        itemOrder: seededShuffle(
          practice.items.map((_, index) => index),
          seed
        ),
        pos: 0,
        placed: []
      };
    }
    if (practice.type === "match") {
      return {
        type: "match",
        solved: false,
        error: "",
        lastWhy: "",
        attempts: 0,
        pairOrder: seededShuffle(
          practice.pairs.map((_, index) => index),
          seed
        ),
        rightOrder: seededShuffle(
          practice.pairs.map((pair) => pair.right),
          `${seed}:right`
        ),
        pos: 0,
        matched: [],
        currentAttempts: 0
      };
    }
    return { type: "sequence", solved: false, error: "", lastWhy: "", attempts: 0, order: [], placed: [] };
  }

  function prepareStepState(targetSession, stepIndex) {
    targetSession.stepIndex = stepIndex;
    const step = targetSession.steps[stepIndex];
    if (!step) return;
    if (step.type === "detective") {
      targetSession.detectiveSelected = new Set();
      targetSession.detectiveState = "idle";
      targetSession.detectiveAttempts = 0;
    } else if (step.type === "learn") {
      targetSession.learnRevealed = false;
      targetSession.learnId = step.knowledgeId;
      targetSession.practice = null;
    } else if (step.type === "branch") {
      targetSession.branchState = {
        selected: null,
        correct: false,
        wrongIndex: null,
        feedback: null,
        firstTry: true,
        autoPlayed: false
      };
    } else if (step.type === "final") {
      targetSession.finalState = {
        completed: new Set(),
        recordings: {},
        recording: null,
        error: "",
        playingAll: false
      };
    } else if (step.type === "summary") {
      markSummaryComplete(targetSession);
    }
  }

  function markSummaryComplete(targetSession) {
    if (!targetSession || targetSession.summaryRecorded) return;
    const progress = unitProgress(targetSession.unitId);
    const now = Date.now();
    const seconds = Math.max(15, Math.min(3600, Math.round((now - targetSession.startedAt) / 1000)));
    progress.modes[targetSession.mode] = { done: true, at: now };
    progress.lastPlayed = now;
    targetSession.seconds = seconds;
    targetSession.summaryRecorded = true;
    targetSession.finished = true;
    state.sessions.push({
      unitId: targetSession.unitId,
      mode: targetSession.mode,
      at: now,
      seconds,
      knowledge: Object.keys(progress.notes).length,
      branches: Object.keys(progress.branches).length
    });
    state.sessions = state.sessions.slice(-100);
    saveState();
    setTimeout(fireConfetti, 140);
  }

  function goNextStep() {
    if (!session || route.name !== "play") return;
    if (session.stepIndex >= session.steps.length - 1) return;
    AUDIO.stop();
    stopRecording(false);
    stopPreviewAudio();
    const nextIndex = session.stepIndex + 1;
    prepareStepState(session, nextIndex);
    renderPlayer();
    window.scrollTo(0, 0);
  }

  function fireConfetti() {
    if (!confettiRoot || state.settings.reducedMotion) return;
    const colors = ["#ff8062", "#ffd166", "#4fd0a8", "#5fb4e8", "#8b70d8", "#f0789a"];
    confettiRoot.innerHTML = "";
    for (let index = 0; index < 42; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${4 + Math.random() * 92}%`;
      piece.style.background = colors[index % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.55}s`;
      piece.style.animationDuration = `${2.3 + Math.random() * 1.6}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      confettiRoot.appendChild(piece);
    }
    setTimeout(() => {
      if (confettiRoot) confettiRoot.innerHTML = "";
    }, 4400);
  }

  function playerActStepper(step) {
    const acts = [
      { number: 0, label: "情境剧场", sub: "听故事 · 抓线索" },
      { number: 1, label: "侦探笔记", sub: "懂表达 · 会运用" },
      { number: 2, label: "轮到你上场", sub: "做回应 · 敢开口" }
    ];
    return `<div class="player-acts" aria-label="三幕进度">
      ${acts
        .map((act) => {
          const done = step.type === "summary" || step.act > act.number;
          const active = step.type !== "summary" && step.act === act.number;
          return `<div class="player-act ${active ? "is-active" : ""} ${done ? "is-done" : ""}">
            <span class="player-act-number">${done ? ART.icon("check", 13) : act.number + 1}</span>
            <span class="player-act-copy"><strong>${act.label}</strong><small>${act.sub}</small></span>
          </div>`;
        })
        .join("")}
    </div>`;
  }

  function renderPlayer() {
    if (!session) return;
    const step = currentStep();
    const unit = UNIT_MAP.get(session.unitId);
    const story = session.story;
    const percent = Math.round((session.stepIndex / Math.max(1, session.steps.length - 1)) * 100);
    const soundOn = state.settings.sound;
    appEl.innerHTML = `<div class="player-page">
      <header class="player-header">
        <div class="player-header-inner">
          <button type="button" class="icon-button player-exit" data-action="exit-player" aria-label="离开本场演出">${ART.icon(
            "arrowLeft",
            20
          )}</button>
          <div class="player-title">
            <small>第 ${story.episode} 集 · ${esc(unit.volLabel.replace("二年级", ""))} Unit ${unit.number} · ${esc(
      MODES[session.mode].label
    )}</small>
            <strong>${esc(story.storyTitle)}</strong>
          </div>
          ${playerActStepper(step)}
          <div class="player-header-actions">
            <button type="button" class="icon-button sound-toggle ${soundOn ? "" : "is-off"}" data-action="toggle-sound" data-sound-toggle aria-label="${
      soundOn ? "关闭声音" : "打开声音"
    }" aria-pressed="${soundOn}">${ART.icon("volume", 19)}<span class="sound-toggle-label">${soundOn ? "声音开" : "声音关"}</span></button>
          </div>
        </div>
        <div class="player-progress-track"><i style="width:${percent}%"></i></div>
      </header>
      <main id="main-content" class="player-main">
        ${renderPlayerStep(step)}
      </main>
    </div>`;
    afterRenderPlayerStep(step);
  }

  function stepHeading(actLabel, title, subtitle) {
    return `<div class="step-heading">
      <div>
        <div class="eyebrow"><span class="eyebrow-dot"></span>${esc(actLabel)}</div>
        <h1>${esc(title)}</h1>
        ${subtitle ? `<p>${esc(subtitle)}</p>` : ""}
      </div>
      <div class="step-count-pill">${session.stepIndex + 1}<span>/ ${session.steps.length}</span></div>
    </div>`;
  }

  function renderPlayerStep(step) {
    if (step.type === "story") return renderStoryStep();
    if (step.type === "detective") return renderDetectiveStep();
    if (step.type === "learn") return renderLearnStep(step);
    if (step.type === "branch") return renderBranchStep(step);
    if (step.type === "final") return renderFinalStep();
    return renderSummaryStep();
  }

  function renderStoryStep() {
    const unit = UNIT_MAP.get(session.unitId);
    const story = session.story;
    const cast = story.cast.filter((voiceId) => voiceId !== "narrator");
    const heardAll = session.heard.size >= story.lines.length;
    const lines = story.lines
      .map((line, index) => {
        const meta = VOICE[line.speaker] || VOICE.narrator;
        const active = index === session.currentLine;
        const heard = session.heard.has(index);
        return `<button type="button" class="script-line ${active ? "is-active" : ""} ${heard ? "is-heard" : ""}" data-action="story-play-line" data-index="${index}" data-line-index="${index}" style="--speaker-color:${esc(
          meta.color
        )}" aria-label="播放第 ${index + 1} 句，${esc(meta.name)}：${esc(line.en)}">
          <span class="script-avatar" aria-hidden="true">${meta.emoji}</span>
          <span class="script-content">
            <span class="script-speaker">${esc(meta.name)}${line.speaker === "narrator" ? " · 旁白" : ""}${
          heard ? `<i class="heard-mark" aria-label="已听">${ART.icon("check", 11)}</i>` : ""
        }</span>
            <span class="script-en">${esc(line.en)}</span>
            <span class="script-zh">${esc(line.zh)}</span>
          </span>
          <span class="script-play" aria-hidden="true">${ART.icon(active ? "volume" : "play", 15)}</span>
        </button>`;
      })
      .join("");
    return `<div class="step-shell story-step">
      ${stepHeading("第一幕 · 情境剧场", "先听故事，不急着翻译", "点“听完整幕”自动逐句播放；也可以点任意一句，从那里开始听。当前台词会亮起来。")}
      <div class="story-layout">
        <section class="story-stage-card" style="--unit-accent:${esc(unit.accent)}">
          <div class="stage-frame">
            ${ART.unitScene(unit, { className: "story-scene-svg" })}
            <div class="stage-top-badges">
              <span class="badge badge-ink">${unit.badge} ${esc(unit.station)}</span>
              <span class="ambience-chip">${ART.icon("ear", 15)} ${esc(story.ambienceLabel)}</span>
            </div>
            <div class="stage-now-bubble" data-now-playing>
              <span class="now-dot"></span>
              <div><small>现在播放</small><strong>点一下“听完整幕”，好戏马上开始</strong><p>啵啵会带你把每一句都听清楚。</p></div>
            </div>
          </div>
          <div class="stage-cast-row">
            <span class="cast-label">本集演员</span>
            <div class="cast-list">${cast
              .map(
                (voiceId) =>
                  `<span class="cast-chip">${voiceAvatar(voiceId)}<span>${esc(VOICE[voiceId].name)}</span></span>`
              )
              .join("")}</div>
          </div>
          <div class="story-control-bar">
            <button type="button" class="button button-primary" data-action="story-play-all" data-story-primary>${ART.icon(
              "play",
              18
            )}<span>${session.storyDone ? "再听一遍" : "听完整幕"}</span></button>
            <button type="button" class="button button-ghost ${session.slow ? "is-active" : ""}" data-action="story-toggle-slow" data-story-slow aria-pressed="${
      session.slow
    }">${ART.icon("slow", 17)}<span>${session.slow ? "慢速播放中" : "慢速播放"}</span></button>
            <button type="button" class="button button-ghost" data-action="story-stop" data-story-stop disabled>${ART.icon(
              "stop",
              16
            )}<span>停止</span></button>
          </div>
          <div class="listen-progress-row">
            <div class="listen-progress-copy"><strong>本幕听力进度</strong><span><b data-heard-count>${session.heard.size}</b> / ${
      story.lines.length
    } 句</span></div>
            <div class="listen-progress-bar"><i data-heard-bar style="width:${(session.heard.size / story.lines.length) * 100}%"></i></div>
          </div>
        </section>
        <section class="script-panel">
          <div class="script-panel-head">
            <div><span class="eyebrow"><span class="eyebrow-dot"></span>逐句剧本</span><h2>${esc(story.storyTitle)}</h2></div>
            <span class="script-panel-tip">${ART.icon("ear", 16)} 点句子可重听</span>
          </div>
          <div class="script-list" data-script-list>${lines}</div>
        </section>
      </div>
      <div class="step-footer">
        <div class="step-footer-note">${heardAll ? `${ART.icon("check", 16)} 这一幕已经听完，去当一次剧情侦探吧。` : `${ART.icon("ear", 16)} 把 ${story.lines.length} 句都听完，就能继续破案。`}</div>
        <button type="button" class="button button-primary button-large" data-action="story-continue" data-story-continue ${
          heardAll ? "" : "disabled"
        }>去当剧情侦探 ${ART.icon("arrowRight", 18)}</button>
      </div>
    </div>`;
  }

  function updateStoryLineUI(activeIndex) {
    if (!session) return;
    const story = session.story;
    document.querySelectorAll(".script-line").forEach((element) => {
      const index = Number(element.dataset.index);
      element.classList.toggle("is-active", index === activeIndex);
      element.classList.toggle("is-heard", session.heard.has(index));
      const play = element.querySelector(".script-play");
      if (play) play.innerHTML = ART.icon(index === activeIndex ? "volume" : "play", 15);
      const mark = element.querySelector(".heard-mark");
      const speaker = element.querySelector(".script-speaker");
      if (speaker) {
        if (session.heard.has(index) && !mark) {
          const badge = document.createElement("i");
          badge.className = "heard-mark";
          badge.setAttribute("aria-label", "已听");
          badge.innerHTML = ART.icon("check", 11);
          speaker.appendChild(badge);
        } else if (!session.heard.has(index) && mark) {
          mark.remove();
        }
      }
    });
    const activeElement = document.querySelector(`.script-line[data-index="${activeIndex}"]`);
    if (activeElement) {
      activeElement.scrollIntoView({
        block: "nearest",
        behavior: state.settings.reducedMotion ? "auto" : "smooth"
      });
    }
    const bubble = document.querySelector("[data-now-playing]");
    if (bubble) {
      if (activeIndex >= 0 && story.lines[activeIndex]) {
        const line = story.lines[activeIndex];
        const meta = VOICE[line.speaker] || VOICE.narrator;
        bubble.innerHTML = `<span class="now-dot"></span><div><small>现在播放 · ${esc(meta.name)}</small><strong>${esc(
          line.en
        )}</strong><p>${esc(line.zh)}</p></div>`;
      } else if (session.storyPlaying && session.storyPaused) {
        bubble.innerHTML = `<span class="now-dot is-paused"></span><div><small>已暂停</small><strong>深呼吸一下，准备好了再继续</strong><p>点“继续播放”就能接着听。</p></div>`;
      } else if (session.storyPlaying) {
        bubble.innerHTML = `<span class="now-dot"></span><div><small>正在播放</small><strong>下一句马上就来…</strong><p>眼睛可以跟着右侧台词走。</p></div>`;
      } else {
        bubble.innerHTML = `<span class="now-dot"></span><div><small>现在播放</small><strong>点“听完整幕”，好戏马上开始</strong><p>啵啵会带你把每一句都听清楚。</p></div>`;
      }
    }
    const count = document.querySelector("[data-heard-count]");
    if (count) count.textContent = String(session.heard.size);
    const bar = document.querySelector("[data-heard-bar]");
    if (bar) bar.style.width = `${(session.heard.size / story.lines.length) * 100}%`;
  }

  function updateStoryControls() {
    if (!session) return;
    const audioState = AUDIO.getState();
    const primary = document.querySelector("[data-story-primary]");
    const stopButton = document.querySelector("[data-story-stop]");
    const slowButton = document.querySelector("[data-story-slow]");
    const continueButton = document.querySelector("[data-story-continue]");
    const activeDialogue = audioState.mode === "dialogue";
    if (primary) {
      if (activeDialogue && audioState.paused) {
        primary.dataset.action = "story-resume";
        primary.innerHTML = `${ART.icon("play", 18)}<span>继续播放</span>`;
      } else if (activeDialogue) {
        primary.dataset.action = "story-pause";
        primary.innerHTML = `${ART.icon("pause", 18)}<span>暂停播放</span>`;
      } else {
        primary.dataset.action = "story-play-all";
        primary.innerHTML = `${ART.icon("play", 18)}<span>${session.storyDone ? "再听一遍" : "听完整幕"}</span>`;
      }
    }
    if (stopButton) stopButton.disabled = !activeDialogue;
    if (slowButton) {
      slowButton.classList.toggle("is-active", session.slow);
      slowButton.setAttribute("aria-pressed", String(session.slow));
      slowButton.innerHTML = `${ART.icon("slow", 17)}<span>${session.slow ? "慢速播放中" : "慢速播放"}</span>`;
    }
    const heardAll = session.heard.size >= session.story.lines.length;
    if (continueButton) {
      continueButton.disabled = !heardAll;
      continueButton.innerHTML = `${heardAll ? "去当剧情侦探" : `还差 ${session.story.lines.length - session.heard.size} 句`} ${ART.icon(
        "arrowRight",
        18
      )}`;
    }
    const footerNote = document.querySelector(".step-footer-note");
    if (footerNote) {
      footerNote.innerHTML = heardAll
        ? `${ART.icon("check", 16)} 这一幕已经听完，去当一次剧情侦探吧。`
        : `${ART.icon("ear", 16)} 把 ${session.story.lines.length} 句都听完，就能继续破案。`;
    }
  }

  function markStoryDone() {
    if (!session) return;
    if (!session.storyDone) {
      session.storyDone = true;
      const progress = unitProgress(session.unitId);
      progress.story = true;
      touchUnit(session.unitId);
      AUDIO.playSfx("bloom");
    }
  }

  function startStoryPlayback(startIndex) {
    if (!session) return;
    if (!state.settings.sound) {
      showToast("声音目前是关闭的，可在右上角打开后再听。", "info");
      return;
    }
    const story = session.story;
    session.storyPlaying = true;
    session.storyPaused = false;
    const ok = AUDIO.playDialogue(story.lines, {
      ambience: story.ambience,
      startIndex,
      slow: session.slow,
      onLine: (index, phase) => {
        if (!session || route.name !== "play") return;
        if (phase === "start") {
          session.currentLine = index;
          updateStoryLineUI(index);
        } else if (phase === "end") {
          session.heard.add(index);
          session.currentLine = -1;
          updateStoryLineUI(-1);
        } else if (phase === "stop") {
          session.currentLine = -1;
          session.storyPlaying = false;
          session.storyPaused = false;
          updateStoryLineUI(-1);
          updateStoryControls();
        }
      },
      onDone: () => {
        if (!session || route.name !== "play") return;
        session.storyPlaying = false;
        session.storyPaused = false;
        session.currentLine = -1;
        markStoryDone();
        renderPlayer();
      }
    });
    if (!ok) {
      session.storyPlaying = false;
      showToast("现在暂时无法播放，请稍后再试。", "info");
    }
    updateStoryControls();
  }

  function renderDetectiveStep() {
    const story = session.story;
    const multi = session.mode === "long";
    const data = multi ? story.detective.evidence : story.detective.quick;
    const stateName = session.detectiveState;
    const options = data.options
      .map((option, index) => {
        const selected = session.detectiveSelected.has(index);
        const isCorrectAnswer = Boolean(option.correct);
        let className = "";
        if (stateName === "correct") {
          className = isCorrectAnswer ? "is-correct" : "is-eliminated";
        } else if (stateName === "wrong" && selected) {
          className = "is-wrong";
        } else if (selected) {
          className = "is-selected";
        }
        return `<button type="button" class="evidence-option ${className}" data-action="detective-select" data-index="${index}" ${
          stateName === "correct" ? "disabled" : ""
        } aria-pressed="${selected}">
          <span class="evidence-marker">${multi ? (selected || (stateName === "correct" && isCorrectAnswer) ? ART.icon("check", 15) : "") : selected ? '<i></i>' : ""}</span>
          <span class="evidence-copy"><strong>${esc(option.text)}</strong>${
            stateName === "correct" ? `<small>${esc(option.why)}</small>` : ""
          }</span>
        </button>`;
      })
      .join("");
    return `<div class="step-shell detective-step">
      ${stepHeading(
        multi ? "第一幕 · 剧情侦探" : "第一幕 · 剧情速探",
        multi ? "不靠猜，用证据破案" : "抓住线索，读出剧情",
        multi ? "这道题可能有不止一条正确线索。选出所有能支持你推理的证据，再一起检查。" : "读完故事，看看哪一句推断最符合画面和人物的话。"
      )}
      <div class="detective-layout">
        <aside class="detective-scene-card">
          ${ART.unitScene(UNIT_MAP.get(session.unitId), { className: "detective-scene-svg" })}
          <div class="detective-clue-label">${ART.icon("lightbulb", 17)} ${multi ? "证据板 · 多选" : "快速推断 · 单选"}</div>
          <div class="detective-case-note">
            <span>侦探提示</span>
            <p>${esc(data.hint)}</p>
          </div>
        </aside>
        <section class="detective-board">
          <div class="detective-question"><span class="question-mark">?</span><h2>${esc(data.question)}</h2></div>
          <div class="evidence-list">${options}</div>
          ${
            stateName === "wrong"
              ? `<div class="feedback-box feedback-wrong" role="status">${ART.icon("lightbulb", 20)}<div><strong>还差一点，换个角度再看看</strong><p>${esc(
                  data.hint
                )}</p></div></div>`
              : ""
          }
          ${
            stateName === "correct"
              ? `<div class="feedback-box feedback-correct" role="status">${ART.icon("spark", 20)}<div><strong>推理成立！</strong><p>${esc(
                  data.success
                )}</p></div></div>`
              : ""
          }
          <div class="detective-actions">
            <span class="selection-count">已选 ${session.detectiveSelected.size} 条${multi ? "" : "（单选）"}</span>
            ${
              stateName === "correct"
                ? `<button type="button" class="button button-primary button-large" data-action="detective-continue">带着发现去拆表达 ${ART.icon(
                    "arrowRight",
                    18
                  )}</button>`
                : `<button type="button" class="button button-primary button-large" data-action="detective-check" ${
                    session.detectiveSelected.size ? "" : "disabled"
                  }>${ART.icon("spark", 18)}检查我的推理</button>`
            }
          </div>
        </section>
      </div>
    </div>`;
  }

  function checkDetective() {
    if (!session || session.detectiveState === "correct") return;
    const multi = session.mode === "long";
    const data = multi ? session.story.detective.evidence : session.story.detective.quick;
    const correctSet = data.options
      .map((option, index) => (option.correct ? index : -1))
      .filter((index) => index >= 0);
    const selected = Array.from(session.detectiveSelected).sort((a, b) => a - b);
    const expected = correctSet.slice().sort((a, b) => a - b);
    const isRight = selected.length === expected.length && selected.every((value, index) => value === expected[index]);
    if (isRight) {
      session.detectiveState = "correct";
      const progress = unitProgress(session.unitId);
      progress.detective = true;
      touchUnit(session.unitId);
      AUDIO.playSfx("correct");
    } else {
      session.detectiveState = "wrong";
      session.detectiveAttempts += 1;
      AUDIO.playSfx("wrong");
    }
    renderPlayer();
  }

  function renderLearnStep(step) {
    const story = session.story;
    const card = story.knowledge.find((item) => item.id === step.knowledgeId) || story.knowledge[0];
    const learnSteps = session.steps.filter((item) => item.type === "learn");
    const learnIndex = learnSteps.findIndex((item) => item.knowledgeId === card.id);
    const knowledgeList = learnSteps
      .map((item, index) => {
        const itemCard = story.knowledge.find((knowledge) => knowledge.id === item.knowledgeId);
        const done = Boolean(unitProgress(session.unitId).notes[item.knowledgeId]);
        return `<div class="learn-rail-item ${item.knowledgeId === card.id ? "is-active" : ""} ${done ? "is-done" : ""}">
          <span>${done ? ART.icon("check", 13) : index + 1}</span>
          <div><strong>${esc(itemCard.tag)}</strong><small>${esc(itemCard.title)}</small></div>
        </div>`;
      })
      .join("");
    return `<div class="step-shell learn-step">
      ${stepHeading("第二幕 · 声音侦探笔记", card.title, "先听啵啵把规则讲透，再动手试一次。不是考试，是让知识真正动起来。")}
      <div class="learn-layout">
        <article class="learn-card-main">
          <div class="learn-card-top">
            <span class="tag tag-coral">锦囊 ${learnIndex + 1} · ${esc(card.tag)}</span>
            <span class="learn-card-count">${learnIndex + 1} / ${learnSteps.length}</span>
          </div>
          <p class="learn-lead">${esc(card.lead)}</p>
          <div class="focus-banner">
            <div>
              <span class="mini-label">核心句 · 点一下听美式示范</span>
              <strong>${esc(card.focus.en)}</strong>
              <small>${esc(card.focus.zh)}</small>
            </div>
            <div class="focus-audio">
              ${audioPill(card.focus.en, card.focus.voice || "narrator", "听示范")}
              ${audioPill(card.focus.en, card.focus.voice || "narrator", "慢速", "audio-pill-small", true)}
            </div>
          </div>
          <div class="explain-block">
            <h2>${ART.icon("lightbulb", 19)} 拆开讲清楚</h2>
            <p>${esc(card.body)}</p>
          </div>
          <div class="formula-grid">
            ${card.formula
              .map(
                (formula, index) => `<div class="formula-card">
                  <span class="formula-number">0${index + 1}</span>
                  <div><strong>${esc(formula.en)}</strong><small>${esc(formula.zh)}</small></div>
                  ${audioPill(formula.en, formula.voice || "narrator", "听", "audio-pill-icon")}
                </div>`
              )
              .join("")}
          </div>
          <div class="contrast-card">
            <div class="contrast-head"><span class="mini-label">正误对比 · 一眼看穿小坑</span><small>${esc(card.contrast.note)}</small></div>
            <div class="contrast-rows">
              <div class="contrast-row wrong">
                <span class="contrast-mark">✕</span>
                <div><small>常见错误</small><strong>${esc(card.contrast.wrong)}</strong></div>
                ${audioPill(card.contrast.wrong, "narrator", "听错句", "audio-pill-icon")}
              </div>
              <div class="contrast-row right">
                <span class="contrast-mark">✓</span>
                <div><small>正确表达</small><strong>${esc(card.contrast.right)}</strong></div>
                ${audioPill(card.contrast.right, "narrator", "听正确", "audio-pill-icon")}
              </div>
            </div>
          </div>
          <div class="tip-callout">
            <span class="tip-popo">🫧</span>
            <div><strong>啵啵提醒</strong><p>${esc(card.tip)}</p></div>
          </div>
        </article>
        <aside class="learn-side">
          <div class="learn-rail-card">
            <span class="mini-label">本幕笔记路线</span>
            <div class="learn-rail-list">${knowledgeList}</div>
          </div>
          <div class="learn-side-note">
            ${ART.popo({ mood: "thinking", className: "learn-popo" })}
            <div><strong>先理解，再动手</strong><p>看懂规则不算结束，下面的小练习会请你亲手拼一拼、分一分或配一配。</p></div>
          </div>
        </aside>
      </div>
      ${
        session.learnRevealed
          ? renderPractice(card)
          : `<div class="practice-gate" id="practice-gate">
              <div class="practice-gate-icon">${ART.icon("spark", 26)}</div>
              <div><strong>听懂了？让知识动起来。</strong><p>接下来不是选择题，而是亲手排句子、分分类或配配对。</p></div>
              <button type="button" class="button button-primary button-large" data-action="learn-reveal">${ART.icon(
                "arrowRight",
                18
              )}我懂了，试一试</button>
            </div>`
      }
    </div>`;
  }

  function renderPracticeFeedback(practice) {
    if (practice.solved) return "";
    if (practice.error) {
      return `<div class="feedback-box feedback-wrong" role="status">${ART.icon("lightbulb", 20)}<div><strong>再想一想，线索在这里</strong><p>${esc(
        practice.error
      )}</p></div></div>`;
    }
    if (practice.lastWhy) {
      return `<div class="feedback-box feedback-note" role="status">${ART.icon("spark", 20)}<div><strong>这一步有道理</strong><p>${esc(
        practice.lastWhy
      )}</p></div></div>`;
    }
    return "";
  }

  function renderPracticeSuccess(card) {
    const practice = card.practice;
    return `<div class="practice-success">
      <div class="success-badge">${ART.icon("check", 24)}</div>
      <div class="success-copy"><strong>${esc(practice.success)}</strong><p>${esc(practice.say)}</p>${audioPill(
      practice.say,
      "narrator",
      "再听正确示范",
      "audio-pill-small"
    )}</div>
      <button type="button" class="button button-primary button-large" data-action="learn-continue">带着发现继续 ${ART.icon(
        "arrowRight",
        18
      )}</button>
    </div>`;
  }

  function renderPractice(card) {
    const practice = card.practice;
    const stateName = session.practice || initPractice(card, session.unitId);
    let body = "";
    let progressText = "";
    if (practice.type === "sequence") {
      const used = new Set(stateName.placed);
      const full = stateName.placed.length >= practice.answer.length;
      const bank = stateName.order
        .map((bankIndex) => {
          const token = practice.tokens[bankIndex];
          return `<button type="button" class="token-chip ${used.has(bankIndex) ? "is-used" : ""}" data-action="token-pick" data-bank="${bankIndex}" ${
            used.has(bankIndex) || full || stateName.solved ? "disabled" : ""
          }>${esc(token)}</button>`;
        })
        .join("");
      const placed = stateName.placed
        .map(
          (bankIndex, position) =>
            `<button type="button" class="slot-token" data-action="token-remove" data-pos="${position}" ${
              stateName.solved ? "disabled" : ""
            }>${esc(practice.tokens[bankIndex])}${ART.icon("close", 13)}</button>`
        )
        .join("");
      const emptySlots = Array.from({ length: Math.max(0, practice.answer.length - stateName.placed.length) })
        .map(() => `<span class="slot-empty" aria-hidden="true"></span>`)
        .join("");
      progressText = `${stateName.placed.length} / ${practice.answer.length} 个词块`;
      body = `<div class="sequence-builder">
        <div class="answer-strip ${stateName.placed.length ? "" : "is-empty"}">${placed}${emptySlots}${
          stateName.placed.length ? "" : `<span class="answer-placeholder">点下面的词块，把它们排成一句话</span>`
        }</div>
        <div class="token-bank">${bank}</div>
        <div class="practice-controls">
          <button type="button" class="text-button" data-action="token-clear" ${stateName.placed.length && !stateName.solved ? "" : "disabled"}>清空重排</button>
          <button type="button" class="button button-primary" data-action="token-check" ${
            stateName.placed.length === practice.answer.length && !stateName.solved ? "" : "disabled"
          }>${ART.icon("check", 17)}检查句子</button>
        </div>
      </div>`;
    } else if (practice.type === "order") {
      const used = new Set(stateName.placed);
      const full = stateName.placed.length >= practice.items.length;
      const bank = stateName.order
        .map((itemId) => {
          const item = practice.items.find((entry) => entry.id === itemId);
          return `<button type="button" class="order-chip ${used.has(itemId) ? "is-used" : ""}" data-action="order-pick" data-item="${esc(
            itemId
          )}" ${used.has(itemId) || full || stateName.solved ? "disabled" : ""}>
            <strong>${esc(item.text)}</strong><small>${esc(item.zh)}</small>
          </button>`;
        })
        .join("");
      const placed = stateName.placed
        .map((itemId, position) => {
          const item = practice.items.find((entry) => entry.id === itemId);
          return `<button type="button" class="order-slot" data-action="order-remove" data-pos="${position}" ${
            stateName.solved ? "disabled" : ""
          }><span>${position + 1}</span><strong>${esc(item.text)}</strong>${ART.icon("close", 13)}</button>`;
        })
        .join("");
      progressText = `${stateName.placed.length} / ${practice.items.length} 步`;
      body = `<div class="order-builder">
        <div class="order-strip">${placed || `<span class="answer-placeholder">按合理顺序，一次点一张步骤卡</span>`}</div>
        <div class="order-bank">${bank}</div>
        <div class="practice-controls">
          <button type="button" class="text-button" data-action="order-clear" ${stateName.placed.length && !stateName.solved ? "" : "disabled"}>清空重排</button>
          <button type="button" class="button button-primary" data-action="order-check" ${
            stateName.placed.length === practice.items.length && !stateName.solved ? "" : "disabled"
          }>${ART.icon("check", 17)}检查顺序</button>
        </div>
      </div>`;
    } else if (practice.type === "classify") {
      const currentIndex = stateName.itemOrder[stateName.pos];
      const currentItem = currentIndex !== undefined ? practice.items[currentIndex] : null;
      progressText = `${Math.min(stateName.pos, practice.items.length)} / ${practice.items.length} 张卡`;
      const bins = practice.categories
        .map((category) => {
          const placedItems = stateName.placed.filter((entry) => entry.category === category.id);
          return `<div class="classify-bin bin-${esc(category.id)}">
            <div class="bin-head"><span>${category.emoji}</span><div><strong>${esc(category.label)}</strong><small>${esc(category.sub)}</small></div></div>
            <div class="bin-items">${
              placedItems.length
                ? placedItems.map((entry) => `<span class="bin-item">${esc(entry.text)}</span>`).join("")
                : `<span class="bin-empty">等待分类</span>`
            }</div>
          </div>`;
        })
        .join("");
      body = `<div class="classify-game">
        ${
          currentItem
            ? `<div class="classify-current">
                <span class="mini-label">正在分类 · 第 ${stateName.pos + 1} 张</span>
                <strong>${esc(currentItem.text)}</strong>
                <small>${esc(currentItem.zh)}</small>
              </div>
              <div class="classify-categories">${practice.categories
                .map(
                  (category) =>
                    `<button type="button" class="category-button" data-action="classify-choose" data-cat="${esc(category.id)}" ${
                      stateName.solved ? "disabled" : ""
                    }><span>${category.emoji}</span><strong>${esc(category.label)}</strong><small>${esc(category.sub)}</small></button>`
                )
                .join("")}</div>`
            : ""
        }
        <div class="classify-bins">${bins}</div>
      </div>`;
    } else if (practice.type === "match") {
      const pairIndex = stateName.pairOrder[stateName.pos];
      const pair = pairIndex !== undefined ? practice.pairs[pairIndex] : null;
      progressText = `${Math.min(stateName.pos, practice.pairs.length)} / ${practice.pairs.length} 对`;
      body = `<div class="match-game">
        ${
          pair
            ? `<div class="match-current">
                <span class="mini-label">左边 · 情境 / 问句</span>
                <strong>${esc(pair.left)}</strong>
                <small>${esc(pair.zh.split("——")[0])}</small>
              </div>
              <div class="match-options">
                ${stateName.rightOrder
                  .map(
                    (right) =>
                      `<button type="button" class="match-option" data-action="match-choose" data-right="${esc(right)}" ${
                        stateName.solved ? "disabled" : ""
                      }>${esc(right)}</button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${
          stateName.matched.length
            ? `<div class="match-history"><span class="mini-label">已经配好</span>${stateName.matched
                .map((entry) => `<div class="match-pair-done"><span>${esc(entry.left)}</span>${ART.icon("arrowRight", 14)}<strong>${esc(entry.right)}</strong></div>`)
                .join("")}</div>`
            : ""
        }
      </div>`;
    }
    return `<section class="practice-card ${stateName.solved ? "is-solved" : ""}" id="practice-card">
      <div class="practice-head">
        <div><span class="tag tag-mint">动手试一试</span><h2>${esc(practice.title)}</h2><p>${esc(practice.prompt)}</p></div>
        <span class="practice-progress-pill">${esc(progressText)}</span>
      </div>
      <div class="practice-body">${body}</div>
      ${renderPracticeFeedback(stateName)}
      ${stateName.solved ? renderPracticeSuccess(card) : ""}
    </section>`;
  }

  function markPracticeSolved(card) {
    if (!session || !session.practice || session.practice.solved) return;
    session.practice.solved = true;
    session.practice.error = "";
    const progress = unitProgress(session.unitId);
    progress.notes[card.id] = true;
    touchUnit(session.unitId);
    AUDIO.playSfx("correct");
    if (state.settings.sound) AUDIO.playText(card.practice.say, { voice: "narrator" });
    renderPlayer();
  }

  function checkSequencePractice(card) {
    const practice = session.practice;
    const expected = card.practice.answer;
    const actual = practice.placed.map((bankIndex) => card.practice.tokens[bankIndex]);
    if (actual.length === expected.length && actual.every((token, index) => token === expected[index])) {
      markPracticeSolved(card);
    } else {
      practice.error = card.practice.hint;
      practice.attempts += 1;
      AUDIO.playSfx("wrong");
      renderPlayer();
    }
  }

  function checkOrderPractice(card) {
    const practice = session.practice;
    const expected = card.practice.answer;
    if (
      practice.placed.length === expected.length &&
      practice.placed.every((itemId, index) => itemId === expected[index])
    ) {
      markPracticeSolved(card);
    } else {
      practice.error = card.practice.hint;
      practice.attempts += 1;
      AUDIO.playSfx("wrong");
      renderPlayer();
    }
  }

  function classifyPractice(categoryId) {
    const step = currentStep();
    const card = session.story.knowledge.find((item) => item.id === step.knowledgeId);
    const practice = session.practice;
    const item = card.practice.items[practice.itemOrder[practice.pos]];
    if (!item || practice.solved) return;
    if (item.category === categoryId) {
      practice.placed.push({ text: item.text, category: categoryId });
      practice.pos += 1;
      practice.lastWhy = item.why;
      practice.error = "";
      AUDIO.playSfx("tap");
      if (practice.pos >= card.practice.items.length) markPracticeSolved(card);
      else renderPlayer();
    } else {
      practice.error = item.why;
      practice.lastWhy = "";
      practice.attempts += 1;
      AUDIO.playSfx("wrong");
      renderPlayer();
    }
  }

  function matchPractice(right) {
    const step = currentStep();
    const card = session.story.knowledge.find((item) => item.id === step.knowledgeId);
    const practice = session.practice;
    const pair = card.practice.pairs[practice.pairOrder[practice.pos]];
    if (!pair || practice.solved) return;
    if (pair.right === right) {
      practice.matched.push(pair);
      practice.pos += 1;
      practice.currentAttempts = 0;
      practice.lastWhy = pair.why;
      practice.error = "";
      AUDIO.playSfx("correct");
      if (practice.pos >= card.practice.pairs.length) markPracticeSolved(card);
      else renderPlayer();
    } else {
      practice.currentAttempts += 1;
      practice.lastWhy = "";
      practice.error = practice.currentAttempts >= 2 ? pair.why : card.practice.hint;
      practice.attempts += 1;
      AUDIO.playSfx("wrong");
      renderPlayer();
    }
  }

  function renderBranchStep(step) {
    const unit = UNIT_MAP.get(session.unitId);
    const story = session.story;
    const branch = story.branches.find((item) => item.id === step.branchId) || story.branches[0];
    const branchState = session.branchState || {
      selected: null,
      correct: false,
      wrongIndex: null,
      feedback: null,
      firstTry: true,
      autoPlayed: false
    };
    const speakerMeta = VOICE[branch.speaker] || VOICE.narrator;
    const options = branch.options
      .map((option, index) => {
        const selected = branchState.selected === index;
        const wrong = !branchState.correct && branchState.wrongIndex === index;
        const correct = branchState.correct && selected && option.correct;
        return `<button type="button" class="branch-option ${selected ? "is-selected" : ""} ${wrong ? "is-wrong" : ""} ${
          correct ? "is-correct" : ""
        }" data-action="branch-choose" data-index="${index}" ${branchState.correct ? "disabled" : ""} aria-pressed="${selected}">
          <span class="branch-option-letter">${String.fromCharCode(65 + index)}</span>
          <span class="branch-option-copy"><strong>${esc(option.en)}</strong><small>${esc(option.zh)}</small></span>
          <span class="branch-option-state">${
            correct ? ART.icon("check", 16) : wrong ? ART.icon("close", 16) : ART.icon("arrowRight", 16)
          }</span>
        </button>`;
      })
      .join("");
    let reactionHtml = "";
    if (branchState.selected !== null) {
      const chosen = branch.options[branchState.selected];
      if (chosen) {
        const reactionMeta = VOICE[chosen.reaction.speaker] || VOICE.narrator;
        reactionHtml = `<div class="branch-reaction-panel ${branchState.correct ? "is-correct" : "is-wrong"}">
          <div class="branch-reaction-top">
            ${voiceAvatar(chosen.reaction.speaker)}
            <div><small>${branchState.correct ? "角色回应 · 剧情继续" : "角色回应 · 再想一想"}</small><strong>${esc(
          reactionMeta.name
        )}</strong></div>
            ${audioPill(chosen.reaction.en, chosen.reaction.speaker, "再听回应", "audio-pill-small")}
          </div>
          <div class="reaction-bubble"><p class="reaction-en">${esc(chosen.reaction.en)}</p><p class="reaction-zh">${esc(
          chosen.reaction.zh
        )}</p></div>
          <div class="reaction-why"><strong>${branchState.correct ? "为什么这个回应合适？" : "为什么这个回应不够好？"}</strong><p>${esc(
          chosen.why
        )}</p></div>
          ${
            branchState.correct
              ? `<button type="button" class="button button-primary button-large" data-action="branch-continue">剧情继续 ${ART.icon(
                  "arrowRight",
                  18
                )}</button>`
              : `<span class="reaction-retry">${ART.icon("lightbulb", 16)} 换一个更合适的回应试试，剧情会跟着变。</span>`
          }
        </div>`;
      }
    }
    return `<div class="step-shell branch-step">
      ${stepHeading(
        "第三幕 · 轮到你上场",
        "轮到你走进剧情",
        "先听角色在说什么，再选一个既合语法、又合处境的回应。选错不会扣分，角色会用台词告诉你后果。"
      )}
      <div class="branch-layout">
        <section class="branch-visual" style="--unit-accent:${esc(unit.accent)}">
          <div class="branch-scene-frame">
            ${ART.unitScene(unit, { className: "branch-scene-svg" })}
            <span class="branch-scene-caption">${esc(branch.scene)}</span>
          </div>
          <div class="branch-prompt-card" style="--speaker-color:${esc(speakerMeta.color)}">
            <div class="branch-prompt-head">
              ${voiceAvatar(branch.speaker)}
              <div><small>${esc(speakerMeta.name)} 对你说</small><strong>${esc(speakerMeta.note)}</strong></div>
              <button type="button" class="audio-pill audio-pill-small" data-action="branch-replay">${ART.icon(
                "volume",
                16
              )}<span>再听台词</span></button>
            </div>
            <div class="prompt-bubble">
              <p class="prompt-en">${esc(branch.prompt.en)}</p>
              <p class="prompt-zh">${esc(branch.prompt.zh)}</p>
            </div>
          </div>
          <details class="hint-details">
            <summary>${ART.icon("lightbulb", 17)} 给我一点线索</summary>
            <p>${esc(branch.hint)}</p>
          </details>
        </section>
        <section class="branch-choice-panel">
          <div class="branch-choice-head">
            <span class="mini-label">你会怎么回应？</span>
            <span class="branch-choice-note">${branchState.correct ? "回应通过 · 继续剧情" : "先看对象、处境和语法"}</span>
          </div>
          <div class="branch-options">${options}</div>
          ${reactionHtml}
        </section>
      </div>
    </div>`;
  }

  function renderFinalStep() {
    const unit = UNIT_MAP.get(session.unitId);
    const story = session.story;
    const final = story.final;
    const lines = getFinalLines(session);
    const finalState = session.finalState || {
      completed: new Set(),
      recordings: {},
      recording: null,
      error: "",
      playingAll: false
    };
    const completedCount = finalState.completed.size;
    const allDone = completedCount >= lines.length;
    const cards = lines
      .map((line, index) => {
        const done = finalState.completed.has(index);
        const recording = finalState.recordings[index];
        const isRecording = finalState.recording && finalState.recording.index === index;
        return `<article class="speak-card ${done ? "is-done" : ""} ${isRecording ? "is-recording" : ""}">
          <div class="speak-card-head">
            <span class="speak-number">${index + 1}</span>
            <div class="speak-copy">
              <span class="mini-label">第 ${index + 1} 句 · 示范声：美式女声</span>
              <p class="speak-en">${esc(line.en)}</p>
              <p class="speak-zh">${esc(line.zh)}</p>
            </div>
            ${done ? `<span class="done-stamp">${ART.icon("check", 14)} 已说清</span>` : ""}
          </div>
          <div class="speak-tip">${ART.icon("lightbulb", 16)}<span>${esc(line.tip)}</span></div>
          <div class="speak-actions">
            ${audioPill(line.en, "coach", "听示范", "audio-pill-small")}
            ${audioPill(line.en, "coach", "慢速", "audio-pill-small", true)}
            <button type="button" class="record-button ${isRecording ? "is-recording" : ""}" data-action="final-record" data-index="${index}">${ART.icon(
              isRecording ? "stop" : "mic",
              17
            )}<span>${isRecording ? "停止录音" : recording ? "重新录音" : "录下来听听（可选）"}</span></button>
            ${
              recording && !isRecording
                ? `<button type="button" class="audio-pill audio-pill-small" data-action="final-playback" data-index="${index}">${ART.icon(
                    "play",
                    16
                  )}<span>听我的录音</span></button>`
                : ""
            }
            <button type="button" class="button ${done ? "button-ghost" : "button-primary"} button-small" data-action="final-done" data-index="${index}" ${
              isRecording ? "disabled" : ""
            }>${done ? `${ART.icon("check", 15)} 已说清楚` : "我说清楚了"}</button>
          </div>
          ${
            isRecording
              ? `<div class="recording-strip"><span class="rec-dot"></span><span>正在录音…</span><strong data-rec-time>0.0s</strong><small>只留在当前页面，不上传、不保存</small></div>`
              : recording
                ? `<div class="recording-ready">${ART.icon("check", 14)} 已录好，可回听或重录；不会上传，离开页面即清除。</div>`
                : ""
          }
        </article>`;
      })
      .join("");
    return `<div class="step-shell final-step">
      ${stepHeading("第三幕 · 轮到你上场", final.role, final.mission)}
      <div class="final-top-banner" style="--unit-accent:${esc(unit.accent)}">
        <div class="final-banner-copy">
          <span class="badge badge-ink">开口任务 · ${lines.length} 句</span>
          <strong>${esc(final.promptZh)}</strong>
          <small>没有语音评分，也没有“说得不好”。录音只是帮你听听自己；不想录，直接大声说也完全算数。</small>
        </div>
        <div class="final-banner-actions">
          <button type="button" class="button ${finalState.playingAll ? "button-dark" : "button-primary"}" data-action="final-play-all">${ART.icon(
            finalState.playingAll ? "stop" : "play",
            17
          )}<span>${finalState.playingAll ? "停止整段示范" : "听整段示范"}</span></button>
          <span class="ambience-chip">${ART.icon("ear", 15)} ${esc(story.ambienceLabel)}</span>
        </div>
      </div>
      ${finalState.error ? `<div class="feedback-box feedback-wrong" role="status">${ART.icon("lightbulb", 20)}<div><strong>没关系，我们换一种方式</strong><p>${esc(
        finalState.error
      )}</p></div></div>` : ""}
      <div class="speak-list">${cards}</div>
      <div class="step-footer final-footer">
        <div class="step-footer-note">${allDone ? `${ART.icon("check", 16)} ${lines.length} 句都已经说清楚了，去收下你的剧场徽章。` : `${ART.icon("mic", 16)} 已说清 ${completedCount} / ${lines.length} 句。可以按自己的节奏来。`}</div>
        <button type="button" class="button button-primary button-large" data-action="final-finish" ${
          allDone ? "" : "disabled"
        }>收下我的剧场徽章 ${ART.icon("spark", 18)}</button>
      </div>
    </div>`;
  }

  function renderSummaryStep() {
    const unit = UNIT_MAP.get(session.unitId);
    const story = session.story;
    const badges = badgeStates(session.unitId);
    const mastered = badges.filter((badge) => badge.done).length;
    const lines = getFinalLines(session);
    const learnCount = session.steps.filter((step) => step.type === "learn").length;
    const branchCount = session.steps.filter((step) => step.type === "branch").length;
    const nextId = nextUnitId(session.unitId);
    const nextStory = nextId ? STORY_UNITS[nextId] : null;
    const nextUnit = nextId ? UNIT_MAP.get(nextId) : null;
    const mode = MODES[session.mode];
    const seconds = session.seconds || Math.max(15, Math.round((Date.now() - session.startedAt) / 1000));
    return `<div class="step-shell summary-step">
      <section class="summary-hero">
        <div class="summary-hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span>本场演出完成 · ${esc(mode.label)}</div>
          <h1>好戏谢幕，<br /><em>英语留在了你身上。</em></h1>
          <p>${
            session.mode === "short"
              ? `你用 ${esc(formatSeconds(seconds))} 听完《${esc(story.storyTitle)}》，完成了一次推断、一个知识锦囊、一次剧情回应和开口任务。`
              : `你用 ${esc(formatSeconds(seconds))} 走完《${esc(story.storyTitle)}》完整三幕，把推断、表达、回应和开口串成了一次真正的英语使用。`
          }</p>
          <div class="summary-badges">${badges
            .map(
              (badge) =>
                `<span class="summary-badge ${badge.done ? "is-done" : ""}"><i>${badge.icon}</i><span><strong>${esc(
                  badge.label
                )}</strong><small>${badge.done ? "已点亮" : "还差一点"}</small></span></span>`
            )
            .join("")}</div>
          <div class="summary-actions">
            ${
              session.mode === "short"
                ? `<button type="button" class="button button-primary button-large" data-action="summary-continue-long">继续挑战 15 分钟完整场 ${ART.icon(
                    "arrowRight",
                    18
                  )}</button>`
                : `<button type="button" class="button button-primary button-large" data-action="summary-again" data-mode="long">${ART.icon(
                    "play",
                    18
                  )}再演一次完整场</button>`
            }
            <button type="button" class="button button-ghost" data-action="summary-episode">${ART.icon("book", 17)}回到本集</button>
            <button type="button" class="button button-ghost" data-action="summary-parent">${ART.icon("parent", 17)}家长共学卡</button>
            ${
              nextId && (session.mode === "long" || mastered >= 3)
                ? `<button type="button" class="button button-ghost" data-action="summary-next" data-unit="${nextId}">下一集 · ${esc(
                    nextStory.storyTitle
                  )} ${ART.icon("arrowRight", 17)}</button>`
                : ""
            }
          </div>
        </div>
        <div class="summary-popo-wrap">
          ${ART.popo({ mood: "cheer", className: "summary-popo" })}
          <div class="summary-popo-bubble"><strong>${mastered === 4 ? "四枚徽章全部点亮！" : `已点亮 ${mastered}/4 枚徽章`}</strong><span>${
      mastered === 4 ? "这一集你已经能听、能懂、能回应、敢开口。" : "完整场会把四枚徽章全部点亮。"
    }</span></div>
        </div>
      </section>

      <div class="summary-grid">
        <div class="summary-postcard-column">
          <article class="printable-postcard summary-postcard" style="--unit-accent:${esc(unit.accent)}">
            <div class="summary-postcard-art">${ART.postcardArt(unit)}</div>
            <div class="summary-postcard-body">
              <span class="postcard-brand">声芽岛 · 情景剧场</span>
              <span class="postcard-episode">第 ${story.episode} 集 · ${esc(unit.volLabel.replace("二年级", ""))} Unit ${unit.number}</span>
              <h3>${esc(story.storyTitle)}</h3>
              <p class="postcard-en">${esc(story.storyEn)}</p>
              <p class="postcard-line">${esc(story.phrases[0].en)}</p>
              <div class="postcard-stamp-big">${unit.badge}<small>${esc(unit.station)}</small></div>
              <div class="postcard-sign">小演员：${esc(state.profile.name)} · ${esc(formatDate(Date.now()))}</div>
            </div>
          </article>
          <div class="postcard-tools">
            <button type="button" class="button button-ghost button-full" data-action="summary-print">${ART.icon("print", 17)}打印这张场景明信片</button>
            <p>${ART.icon("check", 14)} 明信片已自动收进「我的徽章」</p>
          </div>
        </div>
        <div class="summary-detail-column">
          <div class="summary-stat-grid">
            <div class="summary-stat"><span>听完对白</span><strong>${story.lines.length}<small> 句</small></strong></div>
            <div class="summary-stat"><span>完成知识互动</span><strong>${learnCount}<small> 个</small></strong></div>
            <div class="summary-stat"><span>做出剧情回应</span><strong>${branchCount}<small> 轮</small></strong></div>
            <div class="summary-stat"><span>完成开口表达</span><strong>${lines.length}<small> 句</small></strong></div>
          </div>
          <section class="summary-phrases">
            <div class="summary-section-head"><h3>今天带走的三句话</h3><span>点喇叭可反复听</span></div>
            <div class="summary-phrase-list">${story.phrases
              .map(
                (phrase, index) => `<div class="summary-phrase">
                  <span class="phrase-index">0${index + 1}</span>
                  <div><strong>${esc(phrase.en)}</strong><small>${esc(phrase.zh)}</small></div>
                  ${audioPill(phrase.en, phrase.voice || "narrator", "听", "audio-pill-icon")}
                </div>`
              )
              .join("")}</div>
          </section>
          <section class="summary-parent-tip">
            <div class="summary-section-head"><h3>家长 30 秒共学提示</h3><span>今晚就能用</span></div>
            <p>${esc(story.parent.explain)}</p>
            <div class="summary-ask">${ART.icon("parent", 17)}<span>${esc(story.parent.ask)}</span></div>
          </section>
          ${
            nextUnit
              ? `<div class="summary-next-card" style="--unit-accent:${esc(nextUnit.accent)}">
                  <span class="badge badge-paper">下一集预告</span>
                  <strong>第 ${nextStory.episode} 集 · ${esc(nextStory.storyTitle)}</strong>
                  <small>${esc(nextStory.knowledge[0].focus.en)}</small>
                </div>`
              : ""
          }
        </div>
      </div>
    </div>`;
  }

  function afterRenderPlayerStep(step) {
    if (!session || !step) return;
    if (step.type === "story") {
      updateStoryControls();
      updateStoryLineUI(session.currentLine);
    } else if (step.type === "branch") {
      if (session.branchState && !session.branchState.autoPlayed) {
        session.branchState.autoPlayed = true;
        const branch = session.story.branches.find((item) => item.id === step.branchId);
        if (branch && state.settings.sound) {
          setTimeout(() => {
            if (
              session &&
              route.name === "play" &&
              currentStep() &&
              currentStep().type === "branch" &&
              currentStep().branchId === step.branchId
            ) {
              AUDIO.playDialogue([{ en: branch.prompt.en, speaker: branch.speaker }], {
                ambience: session.story.ambience
              });
            }
          }, 360);
        }
      }
    }
  }

  function branchChoose(index) {
    const step = currentStep();
    if (!session || !step || step.type !== "branch") return;
    const branch = session.story.branches.find((item) => item.id === step.branchId);
    const branchState = session.branchState;
    if (!branch || !branchState || branchState.correct) return;
    const option = branch.options[index];
    if (!option) return;
    branchState.selected = index;
    if (option.correct) {
      branchState.correct = true;
      branchState.wrongIndex = null;
      branchState.feedback = null;
      const progress = unitProgress(session.unitId);
      progress.branches[branch.id] = true;
      touchUnit(session.unitId);
      AUDIO.playSfx("correct");
    } else {
      branchState.wrongIndex = index;
      branchState.firstTry = false;
      branchState.feedback = option;
      AUDIO.playSfx("wrong");
    }
    if (state.settings.sound) {
      AUDIO.playDialogue([{ en: option.reaction.en, speaker: option.reaction.speaker }], {
        ambience: session.story.ambience
      });
    }
    renderPlayer();
  }

  function stopPreviewAudio() {
    if (previewAudio) {
      try {
        previewAudio.pause();
        previewAudio.currentTime = 0;
      } catch (_) {}
      previewAudio = null;
    }
  }

  function playRecorded(index) {
    if (!session || !session.finalState) return;
    const recording = session.finalState.recordings[index];
    if (!recording || !recording.url) return;
    stopPreviewAudio();
    if (state.settings.sound) AUDIO.stop();
    const audio = new Audio(recording.url);
    previewAudio = audio;
    audio.play().catch(() => {
      showToast("这段录音暂时无法播放，可以重新录一次。", "info");
    });
  }

  function stopRecording(shouldRender = true) {
    const finalState = session && session.finalState;
    const recording = finalState && finalState.recording;
    if (!recording) return;
    if (recordingTimer) {
      clearInterval(recordingTimer);
      recordingTimer = null;
    }
    finalState.recording = null;
    try {
      if (recording.recorder.state !== "inactive") recording.recorder.stop();
      else recording.stream.getTracks().forEach((track) => track.stop());
    } catch (_) {
      try {
        recording.stream.getTracks().forEach((track) => track.stop());
      } catch (__) {}
    }
    if (shouldRender && route.name === "play") renderPlayer();
  }

  async function toggleRecording(index) {
    if (!session || !session.finalState) return;
    const finalState = session.finalState;
    if (finalState.recording) {
      stopRecording(true);
      return;
    }
    stopPreviewAudio();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      finalState.error = "这个浏览器暂时不能录音。没关系，直接大声说，再点“我说清楚了”也一样完成。";
      renderPlayer();
      return;
    }
    const activeSession = session;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (session !== activeSession || activeSession.__disposed || route.name !== "play") {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (session !== activeSession || activeSession.__disposed) return;
        const fs = activeSession.finalState;
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (!blob.size) {
          fs.error = "这次好像没有录到声音。可以再试一次，或者直接点“我说清楚了”。";
          fs.recording = null;
          if (route.name === "play") renderPlayer();
          return;
        }
        const old = fs.recordings[index];
        if (old && old.url) URL.revokeObjectURL(old.url);
        fs.recordings[index] = { url: URL.createObjectURL(blob), size: blob.size, at: Date.now() };
        fs.recording = null;
        fs.error = "";
        AUDIO.playSfx("tap");
        if (route.name === "play" && session === activeSession) renderPlayer();
      };
      recorder.start();
      finalState.recording = { index, recorder, stream, startedAt: Date.now() };
      finalState.error = "";
      AUDIO.playSfx("record");
      renderPlayer();
      if (recordingTimer) clearInterval(recordingTimer);
      recordingTimer = setInterval(() => {
        if (!session || !session.finalState || !session.finalState.recording) {
          clearInterval(recordingTimer);
          recordingTimer = null;
          return;
        }
        const timeEl = document.querySelector("[data-rec-time]");
        if (timeEl) {
          timeEl.textContent = `${((Date.now() - session.finalState.recording.startedAt) / 1000).toFixed(1)}s`;
        }
      }, 100);
    } catch (_) {
      if (session === activeSession) {
        finalState.recording = null;
        finalState.error = "没有获得麦克风权限。没关系，直接大声说，再点“我说清楚了”也一样完成。";
        if (route.name === "play") renderPlayer();
      }
    }
  }

  function finalListen(index, slow) {
    if (!session) return;
    if (!state.settings.sound) {
      showToast("声音目前是关闭的，可在右上角打开后再听。", "info");
      return;
    }
    const line = getFinalLines(session)[index];
    if (!line) return;
    if (session.finalState && session.finalState.playingAll) {
      session.finalState.playingAll = false;
      renderPlayer();
    }
    AUDIO.playText(line.en, { voice: "coach", slow });
  }

  function finalPlayAll() {
    if (!session || !session.finalState) return;
    if (!state.settings.sound) {
      showToast("声音目前是关闭的，可在右上角打开后再听。", "info");
      return;
    }
    const finalState = session.finalState;
    if (finalState.playingAll) {
      AUDIO.stopDialogue();
      finalState.playingAll = false;
      renderPlayer();
      return;
    }
    const activeSession = session;
    finalState.playingAll = true;
    renderPlayer();
    AUDIO.playDialogue(getFinalLines(activeSession), {
      ambience: activeSession.story.ambience,
      onDone: () => {
        if (session === activeSession && currentStep() && currentStep().type === "final") {
          activeSession.finalState.playingAll = false;
          renderPlayer();
        }
      }
    });
  }

  function markFinalLineDone(index) {
    if (!session || !session.finalState) return;
    const finalState = session.finalState;
    if (finalState.recording) stopRecording(false);
    finalState.completed.add(index);
    finalState.error = "";
    const lines = getFinalLines(session);
    if (finalState.completed.size >= lines.length) {
      const progress = unitProgress(session.unitId);
      progress.speaking = true;
      touchUnit(session.unitId);
    }
    AUDIO.playSfx("tap");
    renderPlayer();
  }

  function finishFinal() {
    if (!session || !session.finalState) return;
    const lines = getFinalLines(session);
    if (session.finalState.completed.size < lines.length) return;
    const progress = unitProgress(session.unitId);
    progress.speaking = true;
    touchUnit(session.unitId);
    AUDIO.playSfx("bloom");
    goNextStep();
  }

  function cleanupSession() {
    if (!session) return;
    session.__disposed = true;
    const finalState = session.finalState;
    if (recordingTimer) {
      clearInterval(recordingTimer);
      recordingTimer = null;
    }
    if (finalState && finalState.recording) {
      const recording = finalState.recording;
      try {
        recording.recorder.onstop = null;
        if (recording.recorder.state !== "inactive") recording.recorder.stop();
        recording.stream.getTracks().forEach((track) => track.stop());
      } catch (_) {}
      finalState.recording = null;
    }
    if (finalState && finalState.recordings) {
      Object.keys(finalState.recordings).forEach((key) => {
        const item = finalState.recordings[key];
        if (item && item.url) URL.revokeObjectURL(item.url);
      });
    }
    stopPreviewAudio();
  }

  function handlePlayerAction(action, target) {
    if (!session) return false;
    const step = currentStep();
    if (!step) return false;

    if (action === "story-play-all") {
      startStoryPlayback(0);
      return true;
    }
    if (action === "story-play-line") {
      const index = Number(target.dataset.index);
      if (!state.settings.sound) {
        showToast("声音目前是关闭的，可在右上角打开后再听。", "info");
        return true;
      }
      if (AUDIO.getState().mode === "dialogue") {
        AUDIO.seekDialogue(index);
        session.storyPlaying = true;
        session.storyPaused = false;
        updateStoryControls();
      } else {
        startStoryPlayback(index);
      }
      return true;
    }
    if (action === "story-pause") {
      AUDIO.pauseDialogue();
      session.storyPaused = true;
      updateStoryLineUI(session.currentLine);
      updateStoryControls();
      return true;
    }
    if (action === "story-resume") {
      AUDIO.resumeDialogue();
      session.storyPaused = false;
      updateStoryLineUI(session.currentLine);
      updateStoryControls();
      return true;
    }
    if (action === "story-stop") {
      AUDIO.stopDialogue();
      session.storyPlaying = false;
      session.storyPaused = false;
      session.currentLine = -1;
      updateStoryLineUI(-1);
      updateStoryControls();
      return true;
    }
    if (action === "story-toggle-slow") {
      session.slow = !session.slow;
      if (AUDIO.getState().mode === "dialogue") AUDIO.setDialogueSlow(session.slow);
      updateStoryControls();
      return true;
    }
    if (action === "story-continue") {
      if (session.storyDone) goNextStep();
      return true;
    }

    if (action === "detective-select") {
      if (session.detectiveState === "correct") return true;
      const index = Number(target.dataset.index);
      if (session.mode === "long") {
        if (session.detectiveSelected.has(index)) session.detectiveSelected.delete(index);
        else session.detectiveSelected.add(index);
      } else {
        session.detectiveSelected = new Set([index]);
      }
      if (session.detectiveState === "wrong") session.detectiveState = "idle";
      AUDIO.playSfx("tap");
      renderPlayer();
      return true;
    }
    if (action === "detective-check") {
      checkDetective();
      return true;
    }
    if (action === "detective-continue") {
      if (session.detectiveState === "correct") goNextStep();
      return true;
    }

    if (action === "learn-reveal") {
      const learnStep = currentStep();
      const card = session.story.knowledge.find((item) => item.id === learnStep.knowledgeId);
      if (card) {
        session.learnRevealed = true;
        session.practice = initPractice(card, session.unitId);
        AUDIO.playSfx("page");
        renderPlayer();
        setTimeout(() => {
          const practiceEl = document.getElementById("practice-card");
          if (practiceEl) {
            practiceEl.scrollIntoView({
              behavior: state.settings.reducedMotion ? "auto" : "smooth",
              block: "center"
            });
          }
        }, 80);
      }
      return true;
    }
    if (action === "learn-continue") {
      if (session.practice && session.practice.solved) goNextStep();
      return true;
    }
    if (action === "token-pick") {
      const learnStep = currentStep();
      const card = session.story.knowledge.find((item) => item.id === learnStep.knowledgeId);
      const practice = session.practice;
      const bankIndex = Number(target.dataset.bank);
      if (card && practice && !practice.solved && !practice.placed.includes(bankIndex)) {
        if (practice.placed.length < card.practice.answer.length) {
          practice.placed.push(bankIndex);
          practice.error = "";
          AUDIO.playSfx("tap");
          renderPlayer();
        }
      }
      return true;
    }
    if (action === "token-remove") {
      const practice = session.practice;
      if (practice && !practice.solved) {
        practice.placed.splice(Number(target.dataset.pos), 1);
        practice.error = "";
        AUDIO.playSfx("tap");
        renderPlayer();
      }
      return true;
    }
    if (action === "token-clear") {
      if (session.practice && !session.practice.solved) {
        session.practice.placed = [];
        session.practice.error = "";
        AUDIO.playSfx("tap");
        renderPlayer();
      }
      return true;
    }
    if (action === "token-check") {
      const learnStep = currentStep();
      const card = session.story.knowledge.find((item) => item.id === learnStep.knowledgeId);
      if (card && session.practice && !session.practice.solved) checkSequencePractice(card);
      return true;
    }
    if (action === "order-pick") {
      const learnStep = currentStep();
      const card = session.story.knowledge.find((item) => item.id === learnStep.knowledgeId);
      const practice = session.practice;
      const itemId = target.dataset.item;
      if (card && practice && !practice.solved && !practice.placed.includes(itemId)) {
        if (practice.placed.length < card.practice.items.length) {
          practice.placed.push(itemId);
          practice.error = "";
          AUDIO.playSfx("tap");
          renderPlayer();
        }
      }
      return true;
    }
    if (action === "order-remove") {
      if (session.practice && !session.practice.solved) {
        session.practice.placed.splice(Number(target.dataset.pos), 1);
        session.practice.error = "";
        AUDIO.playSfx("tap");
        renderPlayer();
      }
      return true;
    }
    if (action === "order-clear") {
      if (session.practice && !session.practice.solved) {
        session.practice.placed = [];
        session.practice.error = "";
        AUDIO.playSfx("tap");
        renderPlayer();
      }
      return true;
    }
    if (action === "order-check") {
      const learnStep = currentStep();
      const card = session.story.knowledge.find((item) => item.id === learnStep.knowledgeId);
      if (card && session.practice && !session.practice.solved) checkOrderPractice(card);
      return true;
    }
    if (action === "classify-choose") {
      classifyPractice(target.dataset.cat);
      return true;
    }
    if (action === "match-choose") {
      matchPractice(target.dataset.right);
      return true;
    }

    if (action === "branch-choose") {
      branchChoose(Number(target.dataset.index));
      return true;
    }
    if (action === "branch-replay") {
      const branchStep = currentStep();
      if (branchStep && branchStep.type === "branch") {
        if (!state.settings.sound) {
          showToast("声音目前是关闭的，可在右上角打开后再听。", "info");
          return true;
        }
        const branch = session.story.branches.find((item) => item.id === branchStep.branchId);
        if (branch) {
          AUDIO.playDialogue([{ en: branch.prompt.en, speaker: branch.speaker }], {
            ambience: session.story.ambience
          });
        }
      }
      return true;
    }
    if (action === "branch-continue") {
      if (session.branchState && session.branchState.correct) goNextStep();
      return true;
    }

    if (action === "final-listen") {
      finalListen(Number(target.dataset.index), false);
      return true;
    }
    if (action === "final-slow") {
      finalListen(Number(target.dataset.index), true);
      return true;
    }
    if (action === "final-play-all") {
      finalPlayAll();
      return true;
    }
    if (action === "final-record") {
      toggleRecording(Number(target.dataset.index));
      return true;
    }
    if (action === "final-playback") {
      playRecorded(Number(target.dataset.index));
      return true;
    }
    if (action === "final-done") {
      markFinalLineDone(Number(target.dataset.index));
      return true;
    }
    if (action === "final-finish") {
      finishFinal();
      return true;
    }

    if (action === "summary-continue-long") {
      navigate(`/play/${session.unitId}/long`);
      return true;
    }
    if (action === "summary-again") {
      navigate(`/play/${session.unitId}/${target.dataset.mode || session.mode}`);
      return true;
    }
    if (action === "summary-episode") {
      navigate(`/episode/${session.unitId}`);
      return true;
    }
    if (action === "summary-parent") {
      parentUnitId = session.unitId;
      navigate("/parent");
      return true;
    }
    if (action === "summary-next") {
      navigate(`/episode/${target.dataset.unit}`);
      return true;
    }
    if (action === "summary-print") {
      printPostcard();
      return true;
    }
    return false;
  }

  init();
})();
