#!/usr/bin/env node
// Generate the same briefs with and without the rules, then compare.
// node evals/run.mjs <outDir> [--model claude-opus-5-6] [--only settings,billing] base=- rules=rules.md
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { lintFile } from "../scripts/lint-copy.mjs";

const HTML = "\n\nReturn one complete HTML file using Tailwind from the CDN and nothing else. Use realistic sample data.";
const TEXT = "\n\nReturn only the text in Markdown.";
const BRIEFS = {
  "settings.html": "Build the notification settings page of a project management app.",
  "dashboard.html": "Build the main dashboard of an app for online store owners.",
  "customers.html": "Build the customer list page of a CRM used by a small sales team.",
  "billing.html": "Build the billing page of a team workspace app, including plan, payment method, and past invoices.",
  "apikeys.html": "Build the API keys page of a developer platform, including the dialog for creating a key.",
  "incident.html": "Build the incident detail page of an on-call app.",
  "landing-cli.html": "Build a landing page for a command-line tool that finds and removes unused feature flags in a codebase.",
  "landing-notes.html": "Build a landing page for an app that turns meeting recordings into action items.",
  // Held out: don't tune rules against these.
  "holdout-booking.html": "Build the appointments page of a scheduling app for a dental clinic's front desk.",
  "holdout-landing.html": "Build a landing page for a service that repairs and resells used bicycles.",
  "holdout-email.md": "Write the email that tells customers our file storage app is raising its price from $8 to $10 a month.",
  "readme.md": "Write the README for a small open-source CLI that converts CSV files to Parquet.",
  "changelog.md": "Write the changelog post for a release of a team chat app that adds scheduled messages, faster search, and per-channel notification settings.",
  "pr.md": "Write the pull request description for a change that moves image resizing from the web server to a background job, with retries.",
};

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const model = flag("model", "claude-opus-5-6");
const only = flag("only", "").split(",").filter(Boolean);
const [outDir, ...armArgs] = args;
const arms = armArgs.map((a) => a.split("="));
if (!outDir || arms.length === 0) {
  console.error("Usage: node evals/run.mjs <outDir> [--model id] [--only a,b] base=- rules=rules.md");
  process.exit(2);
}
const briefs = Object.keys(BRIEFS).filter((b) => only.length === 0 || only.some((o) => b.startsWith(o)));

function generate(arm, rulesPath, brief) {
  const file = path.join(outDir, arm, brief);
  if (fs.existsSync(file)) return Promise.resolve();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const rules = rulesPath === "-" ? "" : `\n\n${fs.readFileSync(rulesPath, "utf8")}`;
  return new Promise((resolve) => {
    // No tools, settings, or project files, so only the rules differ between arms.
    const child = spawn("claude", [
      "-p", "--model", model, "--effort", "medium", "--setting-sources", "", "--strict-mcp-config",
      "--tools", "", "--disable-slash-commands", "--no-session-persistence",
      "--system-prompt", `You are a helpful assistant.${rules}`,
    ], { cwd: path.dirname(file), stdio: ["pipe", "pipe", "inherit"] });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.on("error", (err) => { console.error(`FAILED ${arm}/${brief}: ${err.message}`); resolve(); });
    child.on("close", (code) => {
      // Unwrap a fenced reply and drop any note after it.
      const text = out.trim().replace(/^```\w*\n([\s\S]*)\n```[\s\S]*$/, "$1");
      if (code !== 0 || text.length < 200) console.error(`FAILED ${arm}/${brief}: ${text.slice(0, 200)}`);
      else fs.writeFileSync(file, text);
      resolve();
    });
    child.stdin.end(BRIEFS[brief] + (brief.endsWith(".md") ? TEXT : HTML));
  });
}

function visibleText(file) {
  const source = fs.readFileSync(file, "utf8");
  if (file.endsWith(".md")) return source;
  return source
    .replace(/<(head|script|style|svg|template)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<\/?(?:a|b|strong|em|i|span|code|kbd|time|small)\b[^>]*>/g, " ")
    .replace(/<[^>]+>/g, "\n");
}

const jobs = briefs.flatMap((b) => arms.map(([arm, rules]) => () => generate(arm, rules, b)));
await Promise.all(Array.from({ length: 10 }, async () => { while (jobs.length) await jobs.shift()(); }));

const totals = {};
for (const brief of briefs) {
  const cells = arms.map(([arm]) => {
    const file = path.join(outDir, arm, brief);
    if (!fs.existsSync(file)) return `${arm}: missing`;
    const words = visibleText(file).split(/\s+/).filter(Boolean).length;
    const mode = brief.endsWith(".html") && !brief.includes("landing") ? "app" : "marketing";
    const findings = lintFile(file, { mode });
    const t = (totals[arm] ??= { words: 0, findings: 0, rules: {} });
    t.words += words;
    t.findings += findings.length;
    for (const f of findings) t.rules[f.rule] = (t.rules[f.rule] ?? 0) + 1;
    return `${arm}: ${words} words, ${findings.length} findings`;
  });
  console.log(`${brief.padEnd(22)}${cells.map((c) => c.padEnd(30)).join("")}`);
}
console.log(JSON.stringify(totals, null, 2));
