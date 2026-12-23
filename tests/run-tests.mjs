import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lintFile } from "../scripts/lint-copy.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixture = (name) => path.join(__dirname, "fixtures", name);

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`PASS  ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL  ${name}`);
    console.error(`  ${err.message}`);
    failed++;
  }
}

function rulesFrom(findings) {
  return new Set(findings.map((f) => f.rule));
}

test("pass.tsx produces zero findings", () => {
  const findings = lintFile(fixture("pass.tsx"), { mode: "app" });
  assert.deepEqual(findings, [], `Unexpected findings: ${JSON.stringify(findings, null, 2)}`);
});

test("pass.json produces zero findings", () => {
  const findings = lintFile(fixture("pass.json"), { mode: "app" });
  assert.deepEqual(findings, [], `Unexpected findings: ${JSON.stringify(findings, null, 2)}`);
});

test("pass.md produces zero findings (and ignores fenced code blocks)", () => {
  const findings = lintFile(fixture("pass.md"), { mode: "marketing" });
  assert.deepEqual(findings, [], `Unexpected findings: ${JSON.stringify(findings, null, 2)}`);
});

test("fail-ui.tsx catches all UI microcopy and structural smells", () => {
  const findings = lintFile(fixture("fail-ui.tsx"), { mode: "app" });
  const rules = rulesFrom(findings);
  const expected = [
    "three-tier-title-stack",
    "heading-subtitle-echo",
    "monospace-eyebrow",
    "fake-telemetry",
    "emoji-chrome",
    "control-overexplanation",
    "context-leakage",
    "happy-talk",
    "redundant-placeholder",
    "routine-exclamation",
  ];
  for (const rule of expected) {
    assert.ok(rules.has(rule), `Expected rule "${rule}" to fire. Got: ${[...rules].join(", ")}`);
  }
});

test("fail-marketing.tsx catches negative-positive restatements and LLM prose tropes", () => {
  const findings = lintFile(fixture("fail-marketing.tsx"), { mode: "marketing" });
  const rules = rulesFrom(findings);
  const expected = [
    "three-tier-title-stack",
    "ai-buzzword",
    "soft-buzzword",
    "negative-positive-restatement",
    "participle-padding",
    "dramatic-fragments",
    "false-range",
    "rhetorical-hook",
    "filler-adverb",
    "em-dash-pivot",
  ];
  for (const rule of expected) {
    assert.ok(rules.has(rule), `Expected rule "${rule}" to fire. Got: ${[...rules].join(", ")}`);
  }

  // Verify multiple flavors of negative-positive restatement fired
  const negPosCount = findings.filter((f) => f.rule === "negative-positive-restatement").length;
  assert.ok(negPosCount >= 4, `Expected >=4 negative-positive hits, got ${negPosCount}`);
});

test("fail.json catches i18n subtitle echo, control over-explanation, buzzwords, and negative-positive", () => {
  const findings = lintFile(fixture("fail.json"), { mode: "app" });
  const rules = rulesFrom(findings);
  for (const rule of [
    "heading-subtitle-echo",
    "control-overexplanation",
    "ai-buzzword",
    "negative-positive-restatement",
    "happy-talk",
  ]) {
    assert.ok(rules.has(rule), `Expected rule "${rule}" in fail.json. Got: ${[...rules].join(", ")}`);
  }
});

test("fail.md catches markdown prose tropes", () => {
  const findings = lintFile(fixture("fail.md"), { mode: "marketing" });
  const rules = rulesFrom(findings);
  for (const rule of [
    "false-range",
    "negative-positive-restatement",
    "ai-buzzword",
    "participle-padding",
    "rhetorical-hook",
    "filler-adverb",
  ]) {
    assert.ok(rules.has(rule), `Expected rule "${rule}" in fail.md. Got: ${[...rules].join(", ")}`);
  }
});

test("pass-visual.tsx produces zero findings on near misses", () => {
  const findings = lintFile(fixture("pass-visual.tsx"), { mode: "app" });
  assert.deepEqual(findings, [], `Unexpected findings: ${JSON.stringify(findings, null, 2)}`);
});

test("fail-visual.tsx reports every line marked with an expected rule", () => {
  const file = fixture("fail-visual.tsx");
  const hits = new Set(lintFile(file, { mode: "app" }).map((f) => `${f.line}:${f.rule}`));
  const expected = fs
    .readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, i) => {
      const m = line.match(/expect: ([\w-]+)/);
      return m ? [`${i + 1}:${m[1]}`] : [];
    });
  assert.ok(expected.length > 0);
  assert.deepEqual(expected.filter((e) => !hits.has(e)), [], `Got: ${[...hits].join(", ")}`);
});

test("separators in JSON flag middots and allow vue-i18n plurals", () => {
  const findings = lintFile(fixture("separators.json"), { mode: "app" });
  assert.deepEqual(findings.map((f) => `${f.line}:${f.rule}`), ["2:separator-characters"]);
});

console.log(`\nTests: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
