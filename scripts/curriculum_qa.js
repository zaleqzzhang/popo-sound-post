#!/usr/bin/env node
/* Completes all 12 units in long mode through the real UI, using accelerated
 * media playback only to keep the QA run short.
 */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.POPO_BASE_URL || "http://127.0.0.1:4173";
const CHROME =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SHOT_DIR = process.env.QA_SHOT_DIR || "/tmp/popo-qa";

function assert(condition, message) {
  if (!condition) throw new Error("ASSERT: " + message);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function solveSequence(page, card) {
  for (const token of card.practice.answer) {
    await page
      .locator(".token-chip:not([disabled])")
      .filter({ hasText: new RegExp(`^${escapeRegExp(token)}$`) })
      .first()
      .click();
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
    await page
      .locator('[data-action="match-choose"]')
      .filter({ hasText: pair.right })
      .first()
      .click();
  }
  await page.waitForSelector(".practice-success", { timeout: 5000 });
}

async function solvePractice(page, card) {
  await page.locator('[data-action="learn-reveal"]').click();
  await page.waitForSelector(".practice-card", { timeout: 5000 });
  if (card.practice.type === "sequence") await solveSequence(page, card);
  else if (card.practice.type === "order") await solveOrder(page, card);
  else if (card.practice.type === "classify") await solveClassify(page, card);
  else if (card.practice.type === "match") await solveMatch(page, card);
  else throw new Error("Unknown practice type: " + card.practice.type);
  await page.locator('[data-action="learn-continue"]').click();
}

async function main() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: CHROME });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.addInitScript(() => {
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function patchedPlay() {
      try {
        this.playbackRate = Math.max(this.playbackRate || 1, 9);
        this.preservesPitch = true;
      } catch (_) {}
      return originalPlay.apply(this, arguments);
    };
  });
  const page = await context.newPage();
  const errors = [];
  const badResponses = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`);
  });

  await page.goto(`${BASE}/#/home`, { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.removeItem("popo-sound-post:story-theater:v1"));
  const unitIds = await page.evaluate(() => Object.keys(window.SoundPostStoryData.units));
  assert(unitIds.length === 12, "发现 12 个单元");

  for (const unitId of unitIds) {
    const started = Date.now();
    const story = await page.evaluate((id) => window.SoundPostStoryData.units[id], unitId);
    await page.goto(`${BASE}/#/play/${unitId}/long`, { waitUntil: "networkidle" });
    await page.waitForSelector(".story-step", { timeout: 10000 });
    await page.locator("[data-story-primary]").click();
    await page.waitForFunction(
      () => {
        const button = document.querySelector("[data-story-continue]");
        return button && !button.disabled;
      },
      null,
      { timeout: 60000 }
    );
    await page.locator("[data-story-continue]").click();

    await page.waitForSelector(".detective-step", { timeout: 10000 });
    const evidence = story.detective.evidence.options;
    for (let index = 0; index < evidence.length; index += 1) {
      if (evidence[index].correct) {
        await page.locator(`[data-action="detective-select"][data-index="${index}"]`).click();
      }
    }
    await page.locator('[data-action="detective-check"]').click();
    await page.waitForSelector(".feedback-correct", { timeout: 5000 });
    await page.locator('[data-action="detective-continue"]').click();

    for (let index = 0; index < story.knowledge.length; index += 1) {
      await page.waitForSelector(".learn-step", { timeout: 10000 });
      await solvePractice(page, story.knowledge[index]);
    }

    for (let index = 0; index < story.branches.length; index += 1) {
      await page.waitForSelector(".branch-step", { timeout: 10000 });
      const branch = story.branches[index];
      const correct = branch.options.findIndex((option) => option.correct);
      await page.locator(`[data-action="branch-choose"][data-index="${correct}"]`).click();
      await page.waitForSelector(".branch-reaction-panel.is-correct", { timeout: 5000 });
      await page.locator('[data-action="branch-continue"]').click();
    }

    await page.waitForSelector(".final-step", { timeout: 10000 });
    const count = await page.locator(".speak-card").count();
    assert(count === 3, `${unitId} 完整场包含 3 句开口任务`);
    for (let index = 0; index < count; index += 1) {
      await page.locator(`[data-action="final-done"][data-index="${index}"]`).click();
    }
    await page.locator('[data-action="final-finish"]').click();
    await page.waitForSelector(".summary-step", { timeout: 10000 });
    assert((await page.locator(".summary-badge.is-done").count()) === 4, `${unitId} 点亮四枚徽章`);
    console.log(`  ✓ ${unitId} ${story.storyTitle} · ${((Date.now() - started) / 1000).toFixed(1)}s`);
  }

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("popo-sound-post:story-theater:v1")));
  assert(Object.keys(saved.progress).length === 12, "保存 12 集进度");
  assert(Object.values(saved.progress).every((unit) => unit.modes.long && unit.modes.long.done), "12 集完整场均已记录");
  assert(Object.values(saved.progress).every((unit) => unit.speaking && unit.detective), "12 集推断与开口均已记录");
  assert(saved.sessions.length === 12, "记录 12 场演出");

  await page.goto(`${BASE}/#/collection`, { waitUntil: "networkidle" });
  assert((await page.locator(".postcard-card.is-full").count()) === 12, "12 张明信片全部四徽章点亮");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOT_DIR, "collection-all-full.png"), fullPage: true });
  assert(errors.length === 0, "全课程流程无脚本错误" + (errors.length ? "：" + errors.join(" | ") : ""));
  assert(badResponses.length === 0, "全课程流程无 404/失败资源" + (badResponses.length ? "：" + badResponses.join(" | ") : ""));
  await browser.close();
  console.log("12 集全流程验收通过。");
}

main().catch((error) => {
  console.error("CURRICULUM QA FAILED:", error.stack || error);
  process.exit(1);
});
