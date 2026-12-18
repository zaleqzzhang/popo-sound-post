#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const outputPath = process.argv[2] || "";

function loadScript(relativePath, context) {
  const source = fs.readFileSync(path.join(root, relativePath), "utf8");
  vm.runInContext(source, context, { filename: relativePath });
}

const context = { window: {} };
vm.createContext(context);
loadScript("js/data.js", context);
loadScript("js/story-data.js", context);

const data = context.window.SoundPostData;
const storyData = context.window.SoundPostStoryData;
const entries = [];
const seen = new Map();
const errors = [];

function add(text, voice = "narrator", meta = {}) {
  if (typeof text !== "string") return;
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return;
  const key = `${voice}|${clean}`;
  if (seen.has(key)) return;
  const entry = { key, text: clean, voice, ...meta };
  seen.set(key, entry);
  entries.push(entry);
}

for (const unit of data.units) {
  const meta = { unit: unit.id, source: "data" };
  for (const word of unit.words) add(word.en, "narrator", { ...meta, kind: "word" });
}

const storyIds = Object.keys(storyData.units);
if (storyIds.length !== 12) errors.push(`Expected 12 story units, found ${storyIds.length}`);

for (const unitId of storyIds) {
  const unit = storyData.units[unitId];
  const meta = { unit: unitId, source: "story" };
  for (const [index, line] of unit.lines.entries()) {
    if (!storyData.voiceCast[line.speaker]) {
      errors.push(`${unitId} line ${index} has unknown speaker ${line.speaker}`);
      continue;
    }
    add(line.en, line.speaker, { ...meta, kind: "line" });
  }
  for (const card of unit.knowledge) {
    add(card.focus.en, card.focus.voice || "narrator", { ...meta, kind: "focus", card: card.id });
    for (const formula of card.formula) {
      add(formula.en, formula.voice || "narrator", { ...meta, kind: "formula", card: card.id });
    }
    add(card.contrast.wrong, "narrator", { ...meta, kind: "contrast-wrong", card: card.id });
    add(card.contrast.right, "narrator", { ...meta, kind: "contrast-right", card: card.id });
    if (card.practice.say) add(card.practice.say, "narrator", { ...meta, kind: "practice", card: card.id });
  }
  for (const branch of unit.branches) {
    add(branch.prompt.en, branch.speaker, { ...meta, kind: "branch-prompt", branch: branch.id });
    for (const option of branch.options) {
      add(option.en, "coach", { ...meta, kind: "branch-option", branch: branch.id });
      if (!storyData.voiceCast[option.reaction.speaker]) {
        errors.push(`${unitId} branch ${branch.id} reaction speaker missing`);
      } else {
        add(option.reaction.en, option.reaction.speaker, {
          ...meta,
          kind: "branch-reaction",
          branch: branch.id
        });
      }
    }
  }
  for (const line of unit.final.lines) add(line.en, "coach", { ...meta, kind: "final" });
  for (const phrase of unit.phrases) add(phrase.en, phrase.voice || "narrator", { ...meta, kind: "phrase" });
  add(unit.parent.focus.en, unit.parent.focus.voice || "narrator", { ...meta, kind: "parent-focus" });
}

const kindCounts = entries.reduce((counts, entry) => {
  counts[entry.kind] = (counts[entry.kind] || 0) + 1;
  return counts;
}, {});
const payload = {
  generatedAt: new Date().toISOString(),
  voiceCast: storyData.voiceCast,
  ambience: [
    "theater",
    "lake",
    "weather",
    "windmill",
    "clothesline",
    "festival",
    "station",
    "town",
    "farm",
    "classroom",
    "stage",
    "planning"
  ],
  stats: {
    total: entries.length,
    byKind: kindCounts
  },
  errors,
  entries
};

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const serialized = JSON.stringify(payload, null, 2);
if (outputPath) {
  fs.writeFileSync(outputPath, serialized);
  console.error(`Collected ${entries.length} audio lines -> ${outputPath}`);
} else {
  process.stdout.write(serialized);
}
