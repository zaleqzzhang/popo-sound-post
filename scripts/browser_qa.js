#!/usr/bin/env node
/* Real-browser end-to-end QA. Requires Playwright and a local Chrome/Chromium.
 * Run:
 *   PLAYWRIGHT_PATH=/path/to/playwright node scripts/browser_qa.js
 */
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");

const BASE = process.env.POPO_BASE_URL || "http://127.0.0.1:4173";
const CHROME =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SHOT_DIR = process.env.QA_SHOT_DIR || "/tmp/popo-qa";
const fs = require("fs");

function assert(condition, message) {
  if (!condition) throw new Error("ASSERT: " + message);
  console.log("  ✓ " + message);
}

async function shot(page, filename) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(160);
  await page.waitForTimeout(480);
  await page.screenshot({ path: path.join(SHOT_DIR, filename), fullPage: true });
}

async function waitStep(page, type) {
  await page.waitForSelector(`.${type}-step`, { timeout: 15000 });
}

async function finishStory(page, unitId) {
  const story = await page.evaluate((id) => window.SoundPostStoryData.units[id], unitId);
  await page.locator("[data-story-primary]").click();
  await page.waitForFunction(
    () => {
      const button = document.querySelector("[data-story-continue]");
      return button && !button.disabled;
    },
    null,
    { timeout: 120000 }
  );
  const count = await page.locator("[data-heard-count]").innerText();
  assert(Number(count) === story.lines.length, `听完 ${story.lines.length} 句对白（当前 ${count}）`);
  await page.locator("[data-story-continue]").click();
  await waitStep(page, "detective");
}

async function passDetective(page, unitId, mode) {
  const info = await page.evaluate(
    ({ id, currentMode }) => {
      const story = window.SoundPostStoryData.units[id];
      const data = currentMode === "long" ? story.detective.evidence : story.detective.quick;
      return data.options.map((option, index) => ({ index, correct: Boolean(option.correct) }));
    },
    { id: unitId, currentMode: mode }
  );
  const correct = info.filter((item) => item.correct).map((item) => item.index);
  for (const index of correct) {
    await page.locator(`[data-action="detective-select"][data-index="${index}"]`).click();
  }
  await page.locator('[data-action="detective-check"]').click();
  await page.waitForSelector(".feedback-correct", { timeout: 5000 });
  await page.locator('[data-action="detective-continue"]').click();
  await waitStep(page, "learn");
}

async function solveSequence(page, card) {
  for (const token of card.practice.answer) {
    const chip = page.locator(".token-chip:not([disabled])").filter({ hasText: new RegExp(`^${escapeRegExp(token)}$`) }).first();
    await chip.click();
  }
  await page.locator('[data-action="token-check"]').click();
  await page.waitForSelector(".practice-success", { timeout: 5000 });
}

async function solveOrder(page, card) {
  for (const itemId of card.practice.answer) {
    await page.locator(`[data-action="order-pick"][data-item="${itemId}"]`).click();
  }
  await page.locator('[data-action="order-check"]').click();
  await page.waitForSelector(".practice-success", { timeout: 5000 });
}

async function solveClassify(page, card) {
  for (let index = 0; index < card.practice.items.length; index += 1) {
    const currentText = (await page.locator(".classify-current strong").innerText()).trim();
    const item = card.practice.items.find((entry) => entry.text === currentText);
    if (!item) throw new Error("Classify item not found: " + currentText);
    await page.locator(`[data-action="classify-choose"][data-cat="${item.category}"]`).click();
  }
  await page.waitForSelector(".practice-success", { timeout: 5000 });
}

async function solveMatch(page, card) {
  for (let index = 0; index < card.practice.pairs.length; index += 1) {
    const left = (await page.locator(".match-current strong").innerText()).trim();
    const pair = card.practice.pairs.find((entry) => entry.left === left);
    if (!pair) throw new Error("Match pair not found: " + left);
    await page.locator('[data-action="match-choose"]').filter({ hasText: pair.right }).first().click();
  }
  await page.waitForSelector(".practice-success", { timeout: 5000 });
}

async function solvePractice(page, card, shotName = "") {
  await page.locator('[data-action="learn-reveal"]').click();
  await page.waitForSelector(".practice-card", { timeout: 5000 });
  if (shotName) await shot(page, shotName);
  if (card.practice.type === "sequence") await solveSequence(page, card);
  else if (card.practice.type === "order") await solveOrder(page, card);
  else if (card.practice.type === "classify") await solveClassify(page, card);
  else if (card.practice.type === "match") await solveMatch(page, card);
  else throw new Error("Unknown practice type: " + card.practice.type);
  await page.locator('[data-action="learn-continue"]').click();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function completeMode(page, unitId, mode, options = {}) {
  const story = await page.evaluate((id) => window.SoundPostStoryData.units[id], unitId);
  console.log(`\n▶ ${unitId} / ${mode}`);
  await page.goto(`${BASE}/#/play/${unitId}/${mode}`, { waitUntil: "networkidle" });
  await waitStep(page, "story");
  if (options.shotPrefix) await shot(page, `${options.shotPrefix}-story.png`);
  await finishStory(page, unitId);
  if (options.shotPrefix) await shot(page, `${options.shotPrefix}-detective.png`);
  await passDetective(page, unitId, mode);

  const cards = mode === "long" ? story.knowledge : story.knowledge.slice(0, 1);
  for (let index = 0; index < cards.length; index += 1) {
    if (index > 0) await waitStep(page, "learn");
    if (options.shotPrefix && index === 0) {
      await shot(page, `${options.shotPrefix}-learn.png`);
    }
    await solvePractice(
      page,
      cards[index],
      options.shotPrefix && index === 0 ? `${options.shotPrefix}-practice.png` : ""
    );
  }

  const branches = mode === "long" ? story.branches : story.branches.slice(0, 1);
  for (let index = 0; index < branches.length; index += 1) {
    await waitStep(page, "branch");
    if (options.shotPrefix && index === 0) {
      await shot(page, `${options.shotPrefix}-branch.png`);
    }
    const branch = branches[index];
    const correct = branch.options.findIndex((option) => option.correct);
    await page.locator(`[data-action="branch-choose"][data-index="${correct}"]`).click();
    await page.waitForSelector(".branch-reaction-panel.is-correct", { timeout: 5000 });
    await page.locator('[data-action="branch-continue"]').click();
  }

  await waitStep(page, "final");
  if (options.shotPrefix) await shot(page, `${options.shotPrefix}-final.png`);
  const lineCount = await page.locator(".speak-card").count();
  for (let index = 0; index < lineCount; index += 1) {
    await page.locator(`[data-action="final-done"][data-index="${index}"]`).click();
  }
  await page.locator('[data-action="final-finish"]').click();
  await waitStep(page, "summary");
  if (options.shotPrefix) await shot(page, `${options.shotPrefix}-summary.png`);
  assert(await page.locator(".summary-postcard").count() === 1, "完成页出现场景明信片");
  return story;
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: CHROME });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  if (process.env.FAST_AUDIO === "1") {
    await context.addInitScript(() => {
      const originalPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function patchedPlay() {
        try {
          this.playbackRate = Math.max(this.playbackRate || 1, 7);
          this.preservesPitch = true;
        } catch (_) {}
        return originalPlay.apply(this, arguments);
      };
    });
  }
  const page = await context.newPage();
  const errors = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("requestfailed", (request) => failedRequests.push(request.url()));
  page.on("response", (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });

  console.log("▶ 首页与结构");
  await page.goto(`${BASE}/#/home`, { waitUntil: "networkidle" });
  assert((await page.locator("h1").first().innerText()).includes("先走进故事"), "首页主标题正确");
  assert((await page.locator(".episode-card").count()) === 12, "首页显示 12 集剧场");
  assert((await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)), "桌面首页无横向溢出");
  await shot(page, "home.png");

  await page.locator('.hero-card-actions [data-action="start-mode"][data-mode="short"]').click();
  await page.waitForURL(/#\/play\/u1\/short/);
  await waitStep(page, "story");
  await page.locator('[data-action="story-play-all"]').click();
  await page.waitForTimeout(900);
  const dialogueState = await page.evaluate(() => window.SoundPostAudio.getState());
  assert(dialogueState.mode === "dialogue" && dialogueState.playing, "整幕对白进入播放状态");
  if (process.env.FAST_AUDIO !== "1") {
    await page.locator('[data-action="story-pause"]').click();
    assert((await page.evaluate(() => window.SoundPostAudio.getState())).paused, "对白可暂停");
    await page.locator('[data-action="story-resume"]').click();
    assert(!(await page.evaluate(() => window.SoundPostAudio.getState())).paused, "对白可继续");
  }
  await page.locator('[data-action="story-stop"]').click();
  await page.goto(`${BASE}/#/home`, { waitUntil: "networkidle" });

  const story = await completeMode(page, "u1", "short", { shotPrefix: "short" });
  const shortProgress = await page.evaluate(() => JSON.parse(localStorage.getItem("popo-sound-post:story-theater:v1")));
  assert(shortProgress.progress.u1.story === true, "5 分钟流程记录听故事");
  assert(shortProgress.progress.u1.detective === true, "5 分钟流程记录剧情推断");
  assert(shortProgress.progress.u1.notes.k1 === true, "5 分钟流程记录知识互动");
  assert(shortProgress.progress.u1.branches.b1 === true, "5 分钟流程记录分支回应");
  assert(shortProgress.progress.u1.speaking === true, "5 分钟流程记录开口任务");
  assert(shortProgress.progress.u1.modes.short.done === true, "5 分钟模式已保存");

  await completeMode(page, "u2", "long", { shotPrefix: "long" });
  const longProgress = await page.evaluate(() => JSON.parse(localStorage.getItem("popo-sound-post:story-theater:v1")));
  assert(Object.keys(longProgress.progress.u2.notes).length === 3, "15 分钟流程完成 3 个知识锦囊");
  assert(Object.keys(longProgress.progress.u2.branches).length === 3, "15 分钟流程完成 3 轮分支");
  assert(longProgress.progress.u2.modes.long.done === true, "15 分钟模式已保存");
  assert(
    (await page.locator(".summary-badge.is-done").count()) === 4,
    "15 分钟流程点亮 4 枚徽章"
  );

  console.log("\n▶ 其他页面");
  await page.goto(`${BASE}/#/collection`, { waitUntil: "networkidle" });
  assert((await page.locator(".postcard-card.is-unlocked").count()) === 2, "收藏墙解锁 2 张明信片");
  assert((await page.locator(".postcard-card.is-full").count()) === 1, "u2 明信片显示全掌握");
  await shot(page, "collection.png");

  await page.goto(`${BASE}/#/parent`, { waitUntil: "networkidle" });
  assert((await page.locator(".parent-tonight-card").count()) === 1, "家长共学台显示今晚 3 分钟卡");
  await page.locator('[data-action="set-parent-unit"][data-unit="u3"]').first().click();
  assert((await page.locator(".parent-unit-chip.is-active").innerText()).includes("天气直播"), "家长端可切换单元");
  await shot(page, "parent.png");

  await page.goto(`${BASE}/#/episode/u3`, { waitUntil: "networkidle" });
  assert((await page.locator(".mode-card").count()) === 2, "单元详情展示两种模式");
  assert((await page.locator(".knowledge-preview-card").count()) === 3, "单元详情展示 3 张知识锦囊");
  await shot(page, "episode.png");

  console.log("\n▶ 设置与家长门禁");
  await page.locator('[data-action="open-settings"]').first().click();
  await page.waitForSelector(".modal-card");
  await page.locator("#profile-name").fill("小星星");
  await page.locator('[data-action="pick-avatar"][data-avatar="🐼"]').click();
  await page.locator('[data-action="save-settings"]').click();
  await page.waitForFunction(() => !document.querySelector(".modal-card"));
  assert((await page.locator(".profile-name").first().innerText()) === "小星星", "称呼修改后保存");
  await page.goto(`${BASE}/#/parent`, { waitUntil: "networkidle" });
  await page.locator('[data-action="reset-request"]').first().click();
  await page.locator("#gate-answer").fill("55");
  await page.locator('form[data-form="reset"] button[type="submit"]').click();
  assert((await page.locator(".form-error").count()) === 1, "错误门禁答案被温和拦截");
  await page.locator('[data-action="close-modal"]').first().click();

  console.log("\n▶ 手机端 390×844");
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true
  });
  if (process.env.FAST_AUDIO === "1") {
    await mobile.addInitScript(() => {
      const originalPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function patchedPlay() {
        try {
          this.playbackRate = Math.max(this.playbackRate || 1, 7);
          this.preservesPitch = true;
        } catch (_) {}
        return originalPlay.apply(this, arguments);
      };
    });
  }
  const mobilePage = await mobile.newPage();
  const mobileErrors = [];
  mobilePage.on("pageerror", (error) => mobileErrors.push(error.message));
  await mobilePage.goto(`${BASE}/#/home`, { waitUntil: "networkidle" });
  assert(
    await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    "手机首页无横向溢出"
  );
  await shot(mobilePage, "mobile-home.png");
  await mobilePage.goto(`${BASE}/#/episode/u1`, { waitUntil: "networkidle" });
  assert(
    await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    "手机单元页无横向溢出"
  );
  await shot(mobilePage, "mobile-episode.png");
  await mobilePage.goto(`${BASE}/#/play/u1/short`, { waitUntil: "networkidle" });
  await mobilePage.waitForSelector(".story-step");
  assert(
    await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    "手机剧场页无横向溢出"
  );
  await shot(mobilePage, "mobile-story.png");
  if (process.env.FAST_AUDIO === "1") {
    await finishStory(mobilePage, "u1");
    await passDetective(mobilePage, "u1", "short");
    await mobilePage.waitForSelector(".learn-step");
    await shot(mobilePage, "mobile-learn.png");
    await mobilePage.locator('[data-action="learn-reveal"]').click();
    await mobilePage.waitForSelector(".practice-card");
    await shot(mobilePage, "mobile-practice.png");
  }
  assert(mobileErrors.length === 0, "手机端无脚本错误");

  await browser.close();
  assert(errors.length === 0, "桌面端无控制台/脚本错误" + (errors.length ? "：" + errors.join(" | ") : ""));
  assert(failedRequests.length === 0, "没有失败请求或 404" + (failedRequests.length ? "：" + failedRequests.join(" | ") : ""));
  console.log("\n全部浏览器验收通过。截图目录：" + SHOT_DIR);
}

main().catch((error) => {
  console.error("\nQA FAILED:", error.stack || error);
  process.exit(1);
});
