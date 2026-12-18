#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.createContext(context);
for (const file of ["js/data.js", "js/story-data.js", "js/audio-map.js", "js/scenes.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const data = context.window.SoundPostData;
const story = context.window.SoundPostStoryData;
const audio = context.window.SoundPostAudioMap;
const scenes = context.window.SoundPostScenes;
const errors = [];
const checks = [];

function check(condition, message) {
  if (condition) checks.push(message);
  else errors.push(message);
}

const unitIds = Object.keys(story.units);
check(unitIds.length === 12, "12 个故事单元");
check(data.units.length === 12, "12 个课本单元");

let lines = 0;
let knowledge = 0;
let practices = 0;
let branches = 0;
let branchOptions = 0;
let finalLines = 0;
const requiredAudio = new Set();

function needAudio(text, voice, label) {
  const key = `${voice}|${text}`;
  const file = audio.lines[key];
  if (!file) errors.push(`缺少音频映射：${label} (${key.slice(0, 72)})`);
  else if (!fs.existsSync(path.join(root, "assets", "audio", file))) {
    errors.push(`缺少音频文件：${label} -> ${file}`);
  } else requiredAudio.add(file);
}

for (const unit of data.units) {
  for (const word of unit.words) needAudio(word.en, "narrator", `${unit.id} word ${word.en}`);
}

for (const unitId of unitIds) {
  const unit = story.units[unitId];
  check(unit.lines.length >= 8, `${unitId} 至少 8 句对白`);
  check(unit.knowledge.length === 3, `${unitId} 3 张知识锦囊`);
  check(unit.branches.length === 3, `${unitId} 3 轮分支`);
  check(unit.final.lines.length === 3, `${unitId} 3 句开口任务`);
  check(Boolean(unit.parent && unit.parent.focus && unit.parent.ask), `${unitId} 家长卡完整`);
  lines += unit.lines.length;
  knowledge += unit.knowledge.length;
  branches += unit.branches.length;
  finalLines += unit.final.lines.length;

  unit.lines.forEach((line, index) => {
    check(Boolean(line.en && line.zh), `${unitId} 对白 ${index + 1} 双语完整`);
    check(Boolean(story.voiceCast[line.speaker]), `${unitId} 对白 ${index + 1} 角色有效`);
    if (story.voiceCast[line.speaker]) needAudio(line.en, line.speaker, `${unitId} line ${index + 1}`);
  });

  for (const card of unit.knowledge) {
    practices += 1;
    const practice = card.practice;
    check(Boolean(card.focus.en && card.focus.zh && card.body && card.tip), `${unitId}.${card.id} 知识卡完整`);
    check(Boolean(card.contrast.wrong && card.contrast.right && card.contrast.note), `${unitId}.${card.id} 正误对比完整`);
    check(Boolean(practice.say && practice.hint && practice.success), `${unitId}.${card.id} 练习反馈完整`);
    needAudio(card.focus.en, card.focus.voice || "narrator", `${unitId}.${card.id}.focus`);
    card.formula.forEach((item, index) => needAudio(item.en, item.voice || "narrator", `${unitId}.${card.id}.formula${index}`));
    needAudio(card.contrast.wrong, "narrator", `${unitId}.${card.id}.wrong`);
    needAudio(card.contrast.right, "narrator", `${unitId}.${card.id}.right`);
    needAudio(practice.say, "narrator", `${unitId}.${card.id}.say`);

    if (practice.type === "sequence") {
      const counts = {};
      practice.tokens.forEach((token) => {
        counts[token] = (counts[token] || 0) + 1;
      });
      practice.answer.forEach((token) => {
        counts[token] = (counts[token] || 0) - 1;
      });
      check(Object.values(counts).every((value) => value >= 0), `${unitId}.${card.id} 拼句答案来自词库`);
      check(practice.tokens.length > practice.answer.length, `${unitId}.${card.id} 拼句含干扰词`);
    } else if (practice.type === "classify") {
      const categories = new Set(practice.categories.map((item) => item.id));
      check(practice.items.every((item) => categories.has(item.category)), `${unitId}.${card.id} 分类目标有效`);
    } else if (practice.type === "match") {
      const rights = practice.pairs.map((pair) => pair.right);
      check(new Set(rights).size === rights.length, `${unitId}.${card.id} 配对右项唯一`);
    } else if (practice.type === "order") {
      const ids = new Set(practice.items.map((item) => item.id));
      check(
        practice.answer.length === ids.size && practice.answer.every((id) => ids.has(id)),
        `${unitId}.${card.id} 排序答案有效`
      );
    } else {
      errors.push(`未知练习类型：${unitId}.${card.id} ${practice.type}`);
    }
  }

  for (const branch of unit.branches) {
    check(branch.options.length === 3, `${unitId}.${branch.id} 3 个回应`);
    check(branch.options.some((option) => option.correct), `${unitId}.${branch.id} 至少 1 个合理回应`);
    check(new Set(branch.options.map((option) => option.en)).size === 3, `${unitId}.${branch.id} 选项不重复`);
    needAudio(branch.prompt.en, branch.speaker, `${unitId}.${branch.id}.prompt`);
    for (const option of branch.options) {
      branchOptions += 1;
      check(Boolean(option.reaction && option.reaction.en && option.why), `${unitId}.${branch.id} 回应反馈完整`);
      needAudio(option.en, "coach", `${unitId}.${branch.id}.option`);
      needAudio(option.reaction.en, option.reaction.speaker, `${unitId}.${branch.id}.reaction`);
    }
  }

  unit.final.lines.forEach((line, index) => needAudio(line.en, "coach", `${unitId}.final${index}`));
  unit.phrases.forEach((phrase, index) => needAudio(phrase.en, phrase.voice || "narrator", `${unitId}.phrase${index}`));
  needAudio(unit.parent.focus.en, unit.parent.focus.voice || "narrator", `${unitId}.parent`);
}

check(Object.keys(audio.lines).length === requiredAudio.size, "音频映射与项目必需音频一一对应");
const ambienceNames = Object.keys(audio.ambience);
check(ambienceNames.length === 12, "12 套环境声");
for (const name of ambienceNames) {
  const file = audio.ambience[name];
  check(fs.existsSync(path.join(root, "assets", "audio", file)), `环境声文件存在：${name}`);
}
for (const unitId of unitIds) {
  check(Boolean(audio.ambience[story.units[unitId].ambience]), `${unitId} 环境声映射存在`);
}

for (const unit of data.units) {
  const markup = scenes.unitScene(unit);
  const rasterPath = path.join(root, "assets", "illustrations", `${unit.id}.webp`);
  check(
    markup.startsWith("<svg") && markup.length > 5000 && markup.includes("</svg>"),
    `${unit.id} 场景插图可渲染`
  );
  check(
    fs.existsSync(rasterPath) && markup.includes(`assets/illustrations/${unit.id}.webp`),
    `${unit.id} 高保真 3D 插图存在且已接入`
  );
}

const audioFiles = fs.readdirSync(path.join(root, "assets", "audio")).filter((name) => name.endsWith(".mp3"));
check(audioFiles.length === Object.keys(audio.lines).length + ambienceNames.length, "音频目录文件数一致");
check(audioFiles.every((name) => fs.statSync(path.join(root, "assets", "audio", name)).size > 1000), "所有音频文件非空");

if (errors.length) {
  console.error("项目校验失败：");
  errors.forEach((error) => console.error("  ✗ " + error));
  process.exit(1);
}

console.log("项目校验通过：");
console.log(
  JSON.stringify(
    {
      units: unitIds.length,
      lines,
      knowledge,
      practices,
      branches,
      branchOptions,
      finalLines,
      voiceClips: Object.keys(audio.lines).length,
      ambience: ambienceNames.length,
      audioFiles: audioFiles.length,
      checks: checks.length
    },
    null,
    2
  )
);
