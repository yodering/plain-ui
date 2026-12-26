#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTS = new Set([
  ".tsx",
  ".jsx",
  ".html",
  ".htm",
  ".vue",
  ".svelte",
  ".json",
  ".md",
  ".mdx",
]);

const DEFAULT_IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".output",
  "coverage",
  ".turbo",
  ".claude",
]);

const SKIP_JSON_BASENAMES = new Set([
  "package.json",
  "package-lock.json",
  "pnpm-lock.json",
  "tsconfig.json",
  "jsconfig.json",
  "biome.json",
  "turbo.json",
  "vercel.json",
  "netlify.json",
  "components.json",
]);

const VISIBLE_PROPS = new Set([
  "title",
  "subtitle",
  "description",
  "helperText",
  "helpText",
  "hint",
  "placeholder",
  "label",
  "emptyText",
  "emptyMessage",
  "confirmText",
  "cancelText",
  "cta",
  "ctaLabel",
  "eyebrow",
  "kicker",
  "tagline",
  "heading",
  "subheading",
  "aria-label",
]);

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "for", "from",
  "has", "have", "here", "how", "in", "is", "it", "of", "on", "or", "our",
  "that", "the", "their", "this", "to", "we", "when", "with", "you", "your",
]);

const HEADING_TAGS = new Set([
  "h1", "h2", "h3", "h4",
  "cardtitle", "dialogtitle", "sheettitle", "alertdialogtitle",
  "sectiontitle", "pagetitle", "modaltitle",
]);

const SUBTITLE_TAGS = new Set([
  "p",
  "carddescription", "dialogdescription", "sheetdescription",
  "alertdialogdescription", "formdescription", "helpertext", "subtitle",
]);

const BADGE_TAGS = new Set(["span", "div", "badge", "pill", "status", "tag", "chip"]);

// ---------------------------------------------------------------------------
// Pattern Rules
// ---------------------------------------------------------------------------

const NEGATIVE_POSITIVE_PATTERNS = [
  /\bnot\s+just\s+(?:a|an|another|about|for)?\s*[^.!?\n]{2,65}(?:,\s*but\b|[—–-]\s*it['’]?s\b|;\s*it['’]?s\b|,\s*it['’]?s\b|\.\s*it['’]?s\b)/i,
  /\b(?:it['’]?s|this\s+isn['’]?t|that['’]?s|we['’]?re)\s+not\s+(?:just\s+)?(?:a|an|another)?\s*[^.!?\n]{2,55}(?:[—–-]\s*(?:it['’]?s|we['’]?re)|,\s*(?:it['’]?s|but\s+(?:an?|the|about)\b|we['’]?re)|\.\s*(?:it['’]?s|we['’]?re))/i,
  /\bthis\s+isn['’]?t\s+(?:just\s+)?(?:a|an|another)?\s*[^.!?\n]{2,55}\.\s*it['’]?s\b/i,
  /^not\s+(?:a|an|just|another)\s+[^.!?\n]{2,35}\.\s*(?:not\s+(?:a|an)\s+[^.!?\n]{2,35}\.\s*)?(?:a|an|it['’]?s)\s+\w+/i,
  /\bno\s+[a-z][a-z\s-]{1,28}[.,;]\s*just\s+[a-z]/i,
  /\bstop\s+[a-z]+ing\b[^.!?\n]{0,55}[.,;]\s*start\s+[a-z]+ing\b/i,
  /\b(?:built|designed|made)\s+for\s+[^.,!?\n]{2,35},\s*not\s+[^.,!?\n]{2,35}/i,
  // Only as the end of a sentence: "Pay for hours, not seats". Skips "Today, not having a phone...".
  /\b[a-z]{3,20},\s+not\s+(?:an?\s+|the\s+|just\s+)?[a-z-]{3,20}(?:\s+[a-z-]{3,20})?[.!]?$/i,
];

const CONTROL_OVEREXPLANATION_PATTERNS = [
  /\b(?:enable|toggle|flip|use|click|press|check)\s+this\s+(?:switch|toggle|button|checkbox|setting|option)\s+(?:to|if)\b/i,
  /\bclick\s+here\s+to\b/i,
  /\buse\s+this\s+(?:page|section|panel|tab|screen)\s+to\b/i,
  /\bselect\s+(?:an\s+option|items)\s+from\s+the\s+(?:dropdown|list|menu)\b/i,
];

const HAPPY_TALK_PATTERNS = [
  /\boops(?:ie)?\b/i,
  /\bwhoops\b/i,
  /\bwahoo\b/i,
  /\bhooray\b/i,
  /\byou['’]?re\s+all\s+set\b/i,
  /\bsomething\s+went\s+(?:a\s+little\s+)?sideways\b/i,
  /\bblank\s+canvas\b/i,
  /\bbring\s+your\s+ideas\s+to\s+life\b/i,
  /\b(?:brewing|cooking\s+up|crunching)\s+(?:your|the)\b/i,
  /\bwelcome!\s+here\s+you\s+can\b/i,
  /\bdon['’]?t\s+worry,\s+you\s+can\s+(?:always\s+)?(?:change|cancel)\b/i,
  /\bare\s+you\s+sure\s+you\s+want\s+to\s+proceed\b/i,
  /\bunleash\s+today['’]?s\s+potential\b/i,
];

const HARD_BUZZWORDS = [
  /\bsupercharg(?:e|es|ed|ing)\b/i,
  /\bunleash(?:es|ed|ing)?\s+(?:the|your|today|true|new)\b/i, // Unleash is also a product name
  /\brevolutioniz(?:e|es|ed|ing)\b/i,
  /\breimagin(?:e|es|ed|ing)\b/i,
  /\bgame[- ]changer\b/i,
  /\bcutting[- ]edge\b/i,
  /\bnext[- ]generation\b/i,
  /\btapestry\b/i,
  /\bdelv(?:e|es|ed|ing)\b/i,
  /\bsynerg(?:y|istic|ize)\b/i,
  /\bcommand\s+center\b/i,
  /\belevate\s+your\b/i,
  /\bunlock\s+(?:your|the\s+power|true\s+potential|seamless)\b/i,
  /\bempower(?:s|ed|ing)?\s+(?:your|teams?)\b/i,
  /\bseamless(?:ly)?\b/i,
  /\beffortless(?:ly)?\b/i,
];

const SOFT_BUZZWORDS = [
  /\bstreamlin(?:e|es|ed|ing)\b/i,
  /\bleverag(?:e|es|ed|ing)\s+(?:the|our|your|its|existing|an?|ai)\b/i,
  /\bharness(?:es|ed|ing)?\s+(?:the|your)\b/i,
  /\bholistic\b/i,
  /\btransform\s+your\b/i,
  /\bbuilt\s+for\s+modern\s+teams\b/i,
  /\btestament\s+to\b/i,
  /\b(?:serves|stands)\s+as\s+(?:an?|the)\b/i,
  /\bboasts\s+(?:an?|the|over)\b/i,
  /\b(?:pivotal|vibrant|meticulous(?:ly)?|showcas(?:e|es|ing))\b/i,
  /\bload-bearing\b/i,
  /\bwithout\s+(?:sacrificing|compromising)\b/i,
  /\b(?:matters\s+because|matters\s+more\s+than|distinction\s+matters)\b/i,
];

const CONTEXT_LEAKAGE_PATTERNS = [
  /\b100%\s+client[- ]side\b/i,
  /\bclient[- ]side\s+webassembly\b/i,
  /\bprocessed\s+locally\s+in\s+your\s+browser\b/i,
  /\bbuilt\s+with\s+(?:next\.js|react|tailwind|hugo|svelte|vue)\b/i,
  /\breal\s+services,\s*no\s+mocks\b/i,
  /\byour\s+upload\s+is\s+in\s+the\s+queue\b/i,
  /\bas\s+known\s+people\b/i,
  /\bpowered\s+by\s+(?:cutting[- ]edge\s+)?ai\b/i,
];

const PARTICIPLE_PADDING_PATTERN =
  /,\s+(?:enabling|ensuring|allowing|empowering|helping|making\s+sure)\s+(?:you|your|teams?|users?|that)\b/i;

const FALSE_RANGE_PATTERNS = [
  /\bfrom\s+(?:solo\s+\w+|small\s+\w+|startups?|individuals?|intimate\s+\w+)\s+to\s+(?:global\s+\w+|fortune\s+500|large\s+\w+|enterprise\w*)/i,
  /\bin\s+today['’]?s\s+fast[- ]paced\b/i,
];

const RHETORICAL_HOOK_PATTERNS = [
  /\bready\s+to\s+(?:get\s+started|take\s+your|transform|elevate|supercharge|unlock)\b/i,
  /\blooking\s+for\s+a\s+better\s+way\b/i,
  /\bsound\s+familiar\?/i,
  /\bhere['’]?s\s+why(?:\s+that\s+matters)?:/i,
  /\bthe\s+best\s+part\?/i,
];

const FILLER_ADVERB_OPENERS = [
  /(?:^|[.!?]\s+)(?:easily|simply|effortlessly|seamlessly|quickly|instantly)\s+[a-z]+/i,
];

const SUBTITLE_ECHO_OPENERS = [
  /^(?:manage|configure|customize|adjust|control|update|view\s+and\s+manage)\s+(?:your|how|when)\b/i,
  /^here\s+you\s+can\b/i,
  /^use\s+this\s+(?:page|section|setting|panel)\s+to\b/i,
];

const STATIC_BADGE_WORDS = /^(?:active|live|online|ready|synced|verified|optimal|operational|system\s+ready|system\s+online)$/i;

const MONO_EYEBROW_TEXT = /^(?=.*[A-Z]{2})(?:\/\/\s*|0?\d\s*[—–\-/|]\s*)[A-Z0-9\s\-_/:|]{2,}$/;

const EMOJI_PREFIX_PATTERN = /^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?\s+\S/u;

const DRAMATIC_FRAGMENT_PATTERN =
  /(?:^|\s)([A-Z][A-Za-z0-9'-]+(?:\s+[A-Za-z0-9'-]+){0,2}\.\s+){2,}[A-Z][A-Za-z0-9'-]+(?:\s+[A-Za-z0-9'-]+){0,2}\.(?:\s|$)/;

// Middots and bullets between words. Skips browser tab titles, masks (••••), and Catalan (col·lecció).
const SEPARATOR_PATTERN = /^(?!.*(?:document\.title|<title\b)).*?(?:(?<![·•\p{L}])[·•](?![·•])|&(?:middot|bull);)/u;
const PIPE_SEPARATOR_PATTERN = /(?:^|\s)\|(?:\s|$)/;
const SEPARATOR_MESSAGE = "Don't join words with separator characters; use a layout that fits the content.";

// Leaves dates and times alone ("05 Jan", "09 AM").
const ZERO_PADDED_PATTERN =
  /^0[1-9](?:$|\s*[.)/:—–-]\s+\p{L}|\s+(?!(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|am|pm)\w*\b)\p{L})/iu;

const VAGUE_BUTTON_PATTERN = /^(?:submit|ok|okay|confirm|proceed|yes|no|go|click here)$/i;
const BUTTON_KINDS = new Set([
  "button", "alertdialogaction", "prop:confirmText", "prop:cta", "prop:ctaLabel",
]);

const SUBLABEL_KINDS = new Set([
  "prop:helperText", "prop:helpText", "formdescription", "fielddescription", "helpertext",
]);

// Literal machine text, plus slots where zero-padding or caps are data.
const MACHINE_TEXT_KINDS = new Set(["code", "pre", "kbd", "samp", "option", "td", "time"]);

const MODAL_TAGS = new Set([
  "dialog", "alertdialog", "modal", "sheet", "drawer", "dialog.root", "alertdialog.root",
]);

const BOX_TAGS = new Set(["div", "section", "article", "aside", "li"]);

// "Where you get them", "How the store is doing". Questions are fine in an FAQ.
const CLAUSE_HEADING_PATTERN = /^(?:what|where|when|how|who|why)\s+(?!to\b)[^?]+$/i;

// The product as a character: "It knows a promise from a passing thought".
const PERSONIFIED_PATTERN =
  /\b(?:it|(?:the|your)\s+(?:app|page|tool|server|build|code|test|script|file|system))\s+(?:knows|refuses|remembers|understands|carries|sits|says\s+(?:so(?!\s+far)|when)|never\s+forgets|gets\s+out\s+of\s+your\s+way)\b/i;

const VAGUE_ERROR_PATTERN =
  /^(?:something went wrong|an? (?:unexpected |unknown )?error (?:has )?occurred)[.!]?(?:\s*please try again(?: later)?[.!]?)?$/i;

const UNSOURCED_PROOF_PATTERN =
  /\b(?:trusted|loved|used)\s+by\s+(?:over\s+|more\s+than\s+)?(?:[\d,.]+[km]?\+?|thousands|millions|teams|developers|leading)\b|\bjoin\s+(?:over\s+|more\s+than\s+)?(?:[\d,.]{3,}[km]?\+?|\d+[km]\+?|thousands)\b/i;

const PLACEHOLDER_DATA_PATTERN = /\b(?:acme\s+(?:inc|corp)\b|john\s+doe|jane\s+doe|lorem\s+ipsum)/i;

// Matched against the whole file with comments masked, so they also reach icons,
// chart props, and strings inside expressions.
const SOURCE_RULES = [
  {
    rule: "separator-characters",
    severity: "error",
    re: SEPARATOR_PATTERN,
    message: SEPARATOR_MESSAGE,
  },
  {
    rule: "zero-padded-number",
    severity: "error",
    re: /\b(?:num|number|step|index)\s*:\s*["'`]0[1-9]["'`]/,
    message: "Drop zero-padded numbering; use an ordered list when order matters.",
  },
  {
    rule: "sparkles-icon",
    severity: "error",
    re: /\b\w*IconSparkles?\w*|\b\w*SparklesIcon\b|<\w*Sparkles?\b|\bicon\s*[:=]\s*[{"']?\s*\w*sparkles?\b/i,
    message: "Pick an icon that matches the meaning.",
  },
  {
    rule: "curved-chart",
    severity: "error",
    re: /\btype=["'](?:monotone\w*|natural|basis\w*|cardinal\w*)["']|\bcurve(?:Monotone[XY]|Natural|Basis|Cardinal|CatmullRom)\b/,
    message: "Draw charts with straight lines.",
  },
  {
    rule: "accent-left-border",
    severity: "error",
    re: /\bborder-?left\s*:\s*["'`]?\s*[2-9]px\s+solid(?!\s+var\(--border\b)/i,
    message: "Remove the colored left border.",
  },
  {
    rule: "decorative-motion",
    severity: "warn",
    re: /\bwhileInView\b|\bdata-aos=|\bhover:-translate-y-|\bhover:scale-1|\banimate-bounce\b/,
    message: "Keep motion that answers an action. Remove scroll reveals, hover lifts, and bounces.",
  },
  {
    rule: "decorative-effect",
    severity: "warn",
    re: /\b(?:linear|radial|conic)-gradient\(/,
    message: "Remove decorative gradients and glows.",
  },
  {
    rule: "transition-all",
    severity: "warn",
    re: /\btransition\s*:\s*["'`]?\s*all\b/,
    message: "Name the properties that change.",
  },
  {
    rule: "blocked-zoom",
    severity: "error",
    re: /\buser-scalable\s*=\s*(?:no|0)\b|\bmaximum-scale\s*=\s*1(?:\.0+)?(?![\d.])|\buserScalable\s*:\s*false\b|\bmaximumScale\s*:\s*1(?:\.0+)?(?![\d.])/,
    message: "Let people zoom.",
  },
  {
    rule: "positive-tabindex",
    severity: "error",
    re: /\btabindex\s*=\s*["'{]\s*["']?[1-9]/i,
    message: "Put elements in the right order in the markup; use only 0 or -1.",
  },
];

const COLOR_BORDER_TOKEN =
  /^border-(?:[ls]-)?(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|primary|accent|brand|destructive|danger|warning|success|info)(?:[-/]|$)/;
const ACCENT_TEXT_TOKEN =
  /^(?:italic|underline|bg-clip-text|text-transparent|(?:text|bg|decoration)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|primary|accent|brand)(?:[-/]|$))/;
const LEFT_BORDER_TOKEN = /^border-[ls](?!-(?:0|transparent)$)(?:-|$)/;
const EFFECT_TOKEN =
  /^(?:bg-(?:gradient|linear|radial|conic)-|blur-(?:2xl|3xl)$|(?:drop-)?shadow-\[0_0_(?!0(?:px)?_))/;
// Height is left out because accordions need it.
const LAYOUT_TRANSITION_TOKEN =
  /^transition-\[(?:[^\]]*,)?(?:width|top|left|right|bottom|inset|margin|padding)(?:-[a-z]+)?(?:,|\])/;
const FOCUS_STYLE_TOKEN =
  /focus(?:-visible|-within)?(?:\/[\w-]+)?:(?:!?)(?:ring|border|bg|shadow|underline|outline(?!-(?:none|hidden|0)$))/;
const FOCUSABLE_TAG = /^(?:a|button|input|textarea|select|summary)$|(?:Button|Input|Textarea|Trigger|Link)$/;
const WEIGHT_VARIANT_TOKEN =
  /(?:^|:)(?:hover|active|aria-[^:]+|data-[^:]+):font-(?:medium|semibold|bold)$/;
const WEIGHT_CONDITION =
  /(?:active|selected|current)[^?&\n]{0,40}(?:\?|&&)\s*["'`][^"'`]*\bfont-(?:medium|semibold|bold)\b/i;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getLineNumber(source, index) {
  let line = 1;
  for (let i = 0; i < index && i < source.length; i++) {
    if (source.charCodeAt(i) === 10) line++;
  }
  return line;
}

function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}

function significantWords(text) {
  return normalizeWhitespace(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

/** Share of the heading's words the subtitle repeats. One shared word is normal ("Replace card"). */
function echoRatio(heading, subtitle) {
  const wordsA = new Set(significantWords(heading));
  const wordsB = new Set(significantWords(subtitle));
  let shared = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) shared++;
  }
  return shared < 2 ? 0 : shared / wordsA.size;
}

function inferMode(filePath, explicitMode) {
  if (explicitMode === "app" || explicitMode === "marketing") return explicitMode;
  const lower = filePath.toLowerCase();
  if (
    /(landing|hero|marketing|pricing|home|promo|blog|readme|changelog|docs?)/i.test(lower) ||
    lower.endsWith(".md") ||
    lower.endsWith(".mdx")
  ) {
    return "marketing";
  }
  return "app";
}

function truncateSnippet(text, maxLen = 80) {
  const clean = normalizeWhitespace(text);
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

function stripMarkupTags(inner) {
  // Replace JSX expressions like {user.name} with placeholder text so we don't glue words
  const withoutExpr = inner.replace(/\{[^{}]*\}/g, " ");
  const withoutTags = withoutExpr.replace(/<[^>]+>/g, " ");
  return normalizeWhitespace(withoutTags);
}

function extractAttr(attrString, attrName) {
  const re = new RegExp(
    `(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["'\`]([^"'\`]*)["'\`]\\s*\\})`,
    "i"
  );
  const m = attrString.match(re);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? null;
}

/** Splits a class expression into utilities with their variants (md:, hover:) removed. */
function classTokens(classText) {
  const raw = classText.split(/[\s"'`]+/).filter(Boolean);
  return { raw, base: raw.map((t) => t.replace(/^(?:(?:[\w@/-]|\[[^\]]*\])+:)+/, "")) };
}

function hasAttr(attrs, name) {
  return new RegExp(`(?:^|\\s):?${name}(?=[\\s=]|$)`, "i").test(attrs);
}

const hasSpread = (attrs) => /\{\s*\.\.\.|\bv-bind=/.test(attrs);

/** True for a button or link holding only an icon. Skips children that may render their own text. */
function isUnnamedControl(attrs, inner) {
  if (hasSpread(attrs) || ["aria-label", "aria-labelledby", "title"].some((a) => hasAttr(attrs, a))) return false;
  if (!/<[A-Za-z]/.test(inner) || inner.replace(/<[^>]+>/g, "").trim()) return false;
  if (/<svg\b/i.test(inner)) return !/\b(?:aria-label|alt)=/.test(inner);
  // A lone component with only styling props, such as <Trash2 className="size-4" />.
  return /^\s*<(?:[A-Z]\w*|i)\b(?:\s+(?:class|className|size|stroke|strokeWidth|color|aria-hidden)(?:=(?:"[^"]*"|\{[^{}]*\}))?)*\s*(?:\/>|>\s*<\/i>)\s*$/.test(inner);
}

function isBorderedBox(tagLower, className) {
  if (tagLower === "card") return true;
  const { base } = classTokens(className);
  return BOX_TAGS.has(tagLower) && base.includes("border") && base.some((t) => /^rounded/.test(t));
}

// ---------------------------------------------------------------------------
// Extractors
// ---------------------------------------------------------------------------

/**
 * Masks comments in JS/TS/JSX/HTML so offsets stay aligned with original source lines.
 */
function maskComments(source, isMarkup) {
  let out = source;
  // HTML comments
  out = out.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
  // JSX block comments {/* ... */}
  out = out.replace(/\{\/\*[\s\S]*?\*\/\}/g, (m) => m.replace(/[^\n]/g, " "));
  if (!isMarkup) {
    // JS block comments /* ... */
    out = out.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
    // JS line comments // ... (avoid matching http:// or JSX text //)
    out = out.replace(/(^|[\t ;({,])\/\/[^\n]*/gm, (m, prefix) => {
      return prefix + " ".repeat(m.length - prefix.length);
    });
  }
  return out;
}

function extractUiItems(source, ext) {
  const isHtmlLike = ext === ".html" || ext === ".htm" || ext === ".vue" || ext === ".svelte";
  let clean = maskComments(source, isHtmlLike);

  // For HTML/Vue/Svelte, mask <script> and <style> blocks
  if (isHtmlLike) {
    clean = clean.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) =>
      m.replace(/[^\n]/g, " ")
    );
  }

  const elements = [];
  const strings = [];
  const nested = [];

  // 1. Stack-based tag extractor so nested containers (<main>, <section>, <div>)
  //    never swallow their inner headings, spans, paragraphs, and buttons.
  const tokenRe = /<(\/)?([A-Za-z][A-Za-z0-9._-]*)((?:[^<>"'`{}]|"[^"]*"|'[^']*'|`[^`]*`|\{[^{}]*\})*?)(\/)?>/g;
  const stack = [];
  let match;

  while ((match = tokenRe.exec(clean)) !== null) {
    const [full, isClosing, rawTag, rawAttrs, isSelfClosing] = match;
    const tagLower = rawTag.toLowerCase();

    if (!isClosing) {
      const at = (rule, severity, message) =>
        nested.push({ rule, severity, line: getLineNumber(source, match.index), snippet: full, message });
      if (/^(?:img|Image)$/.test(rawTag) && !hasAttr(rawAttrs, "alt") && !hasSpread(rawAttrs)) {
        at("missing-alt", "error", 'Describe the image in alt, or use alt="" if it is decorative.');
      }
      if (
        /^(?:div|span|li)$/.test(rawTag) &&
        /(?:^|\s)(?:onClick|onclick|@click|on:click)\s*=/.test(rawAttrs) &&
        // Backdrops and wrappers that focus their own input have a keyboard path already.
        !/stopPropagation|aria-hidden|\.focus\(|\binset-0\b/.test(rawAttrs) &&
        !hasAttr(rawAttrs, "role") &&
        !hasSpread(rawAttrs)
      ) {
        at("fake-button", "warn", "Use a button or a link so it works from the keyboard.");
      }
    }

    if (isClosing) {
      // Find nearest matching open tag on the stack
      let openIdx = -1;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tagLower === tagLower) {
          openIdx = i;
          break;
        }
      }
      if (openIdx === -1) continue;

      const open = stack[openIdx];
      stack.length = openIdx;

      const inner = clean.slice(open.contentStart, match.index);
      if (["button", "iconbutton", "a"].includes(open.tagLower) && isUnnamedControl(open.rawAttrs, inner)) {
        nested.push({ rule: "unnamed-control", severity: "warn", line: open.line, snippet: `<${open.rawTag}>${inner}`,
          message: "Add an aria-label that names the action." });
      }
      const hasNestedBlock =
        /<(?:div|section|article|main|header|footer|form|ul|ol|table|h[1-6]|p|button|dialog|label|Card[A-Za-z]*)\b/i.test(
          inner
        );
      const text = stripMarkupTags(inner);

      if (!hasNestedBlock && text.length > 0) {
        const endLine = getLineNumber(source, match.index + full.length);
        elements.push({
          tag: open.rawTag,
          tagLower: open.tagLower,
          className: open.className,
          text,
          line: open.line,
          endLine,
        });
        strings.push({
          text,
          line: open.line,
          kind: open.tagLower,
          className: open.className,
        });
      }
    } else if (!isSelfClosing) {
      const className = extractAttr(rawAttrs, "className") || extractAttr(rawAttrs, "class") || "";
      const line = getLineNumber(source, match.index);
      // `useState<Card>` is a type argument that never closes, so it can't be a parent.
      const isTypeArg = /[\w$]/.test(clean[match.index - 1] ?? "");
      const isModal = !isTypeArg && MODAL_TAGS.has(tagLower);
      const isBox = !isTypeArg && isBorderedBox(tagLower, className);
      if (isModal && stack.some((el) => el.isModal)) {
        nested.push({ rule: "nested-modal", severity: "error", line, snippet: full,
          message: "Don't open a modal inside a modal; use a different mechanism." });
      }
      if (isBox && stack.some((el) => el.isBox)) {
        nested.push({ rule: "nested-borders", severity: "warn", line, snippet: full,
          message: "Don't put a bordered box inside another; separate groups with space." });
      }
      stack.push({
        rawTag,
        rawAttrs,
        tagLower,
        className,
        isModal,
        isBox,
        line,
        contentStart: match.index + full.length,
      });
    }
  }

  // 2. Match visible string props on any tag (including self-closing)
  const propRe =
    /\b([a-zA-Z-]+)\s*=\s*(?:"([^"\n]{2,300})"|'([^'\n]{2,300})'|\{\s*["'`]([^"'`\n]{2,300})["'`]\s*\})/g;
  while ((match = propRe.exec(clean)) !== null) {
    const propName = match[1];
    if (!VISIBLE_PROPS.has(propName)) continue;
    const val = normalizeWhitespace(match[2] ?? match[3] ?? match[4] ?? "");
    if (!val) continue;
    strings.push({
      text: val,
      line: getLineNumber(source, match.index),
      kind: `prop:${propName}`,
      className: "",
    });
  }

  // 3. Match toast / alert calls: toast.error("..."), toast("...")
  const toastRe = /\btoast(?:\.(?:success|error|info|warning|message))?\(\s*["'`]([^"'`\n]{3,300})["'`]/g;
  while ((match = toastRe.exec(clean)) !== null) {
    const val = normalizeWhitespace(match[1]);
    if (!val) continue;
    strings.push({
      text: val,
      line: getLineNumber(source, match.index),
      kind: "toast",
      className: "",
    });
  }

  // Sort elements by line for adjacency checks (eyebrow + heading + subtitle)
  elements.sort((a, b) => a.line - b.line);
  return { elements, strings, nested, clean };
}

function extractJsonStrings(source) {
  let parsed;
  try {
    parsed = JSON.parse(source);
  } catch {
    return [];
  }

  const lines = source.split("\n");
  const results = [];

  function findLineForValue(key, value) {
    const escaped = value.slice(0, 40).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`"${key}"\\s*:\\s*"${escaped}`);
    for (let i = 0; i < lines.length; i++) {
      if (re.test(lines[i])) return i + 1;
    }
    return 1;
  }

  function walk(node, keyPath) {
    if (typeof node === "string") {
      const text = normalizeWhitespace(node);
      if (text.length < 2) return;
      // Skip URLs, hex colors, file paths, or single machine tokens
      if (/^(?:https?:\/\/|#|\/|\.[a-z]+$|[a-z0-9_-]+$)/i.test(text)) return;
      const lastKey = keyPath[keyPath.length - 1] || "";
      results.push({
        text,
        line: findLineForValue(lastKey, node),
        kind: `json:${keyPath.join(".")}`,
        className: "",
      });
    } else if (Array.isArray(node)) {
      node.forEach((item, idx) => walk(item, [...keyPath, String(idx)]));
    } else if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node)) {
        walk(v, [...keyPath, k]);
      }
    }
  }

  walk(parsed, []);
  return results;
}

function extractMarkdownStrings(source) {
  const lines = source.split("\n");
  const results = [];
  let inFence = false;
  let inFrontmatter = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (i === 0 && trimmed === "---") {
      inFrontmatter = true;
      continue;
    }
    if (inFrontmatter) {
      if (trimmed === "---") inFrontmatter = false;
      continue;
    }
    if (/^```/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence || !trimmed) continue;
    // Skip markdown table divider rows
    if (/^\|?[\s:-]+\|[\s|:-]*$/.test(trimmed)) continue;

    // Strip inline code spans so code examples don't trigger prose rules
    const withoutCode = trimmed.replace(/`[^`]+`/g, " ");
    const isHeading = /^#{1,6}\s+/.test(withoutCode);
    const cleaned = normalizeWhitespace(
      withoutCode
        .replace(/^#{1,6}\s+/, "")
        .replace(/^[-*+]\s+/, "")
        .replace(/^\d+\.\s+/, "")
        .replace(/^>\s+/, "")
    );

    if (cleaned.length < 3) continue;
    results.push({
      text: cleaned,
      line: i + 1,
      kind: isHeading ? "md-heading" : "md-text",
      className: "",
    });
  }

  return results;
}

// ---------------------------------------------------------------------------
// Linting Logic
// ---------------------------------------------------------------------------

function checkString(item, mode, isUiFile, findings, filePath) {
  const { text, line, kind, className } = item;
  const add = (rule, severity, message) => {
    findings.push({
      file: filePath,
      line,
      severity,
      rule,
      message,
      snippet: truncateSnippet(text),
    });
  };

  // 1. Negative-positive restatements
  for (const re of NEGATIVE_POSITIVE_PATTERNS) {
    if (re.test(text)) {
      add(
        "negative-positive-restatement",
        "error",
        "State what it is directly instead of defining it by what it is not."
      );
      break;
    }
  }

  // 2. Control over-explanation
  for (const re of CONTROL_OVEREXPLANATION_PATTERNS) {
    if (re.test(text)) {
      add(
        "control-overexplanation",
        "error",
        "Avoid explaining how to operate a standard control; let the label carry the meaning."
      );
      break;
    }
  }

  // 3. Happy talk & chatty states
  for (const re of HAPPY_TALK_PATTERNS) {
    if (re.test(text)) {
      add(
        "happy-talk",
        "error",
        "Remove chatty filler, apologies, or pep-talk copy; state the status or action plainly."
      );
      break;
    }
  }

  // 4. Hard AI buzzwords
  for (const re of HARD_BUZZWORDS) {
    const m = text.match(re);
    if (m) {
      add(
        "ai-buzzword",
        "error",
        `Replace generic AI phrasing ("${m[0]}") with a concrete verb or measurable outcome.`
      );
      break;
    }
  }

  // 5. Soft buzzwords (warnings)
  for (const re of SOFT_BUZZWORDS) {
    const m = text.match(re);
    if (m) {
      add(
        "soft-buzzword",
        "warn",
        `Consider replacing vague phrasing ("${m[0]}") with concrete language.`
      );
      break;
    }
  }

  // 6. Context leakage
  for (const re of CONTEXT_LEAKAGE_PATTERNS) {
    const m = text.match(re);
    if (m) {
      add(
        "context-leakage",
        "warn",
        `Internal implementation or prompt detail ("${m[0]}") leaked into user-facing copy.`
      );
      break;
    }
  }

  // 7. Trailing participle padding
  if (PARTICIPLE_PADDING_PATTERN.test(text)) {
    add(
      "participle-padding",
      "warn",
      "Cut trailing '-ing' padding clauses (e.g. ', enabling teams to...'); keep the concrete fact."
    );
  }

  // 8. Dramatic short fragments
  if (DRAMATIC_FRAGMENT_PATTERN.test(text) || /\bsimple\s+as\s+that\.?$/i.test(text)) {
    add(
      "dramatic-fragments",
      "warn",
      "Avoid stacked 1-3 word fragment sentences; write one direct claim."
    );
  }

  // 9. False ranges & throat-clearing
  for (const re of FALSE_RANGE_PATTERNS) {
    if (re.test(text)) {
      add(
        "false-range",
        "warn",
        "Avoid fake spectrums ('From X to Y') and throat-clearing openers."
      );
      break;
    }
  }

  // 10. Rhetorical Q&A hooks
  for (const re of RHETORICAL_HOOK_PATTERNS) {
    if (re.test(text)) {
      add(
        "rhetorical-hook",
        "warn",
        "Cut rhetorical question hooks; state the point or action directly."
      );
      break;
    }
  }

  // 11. Filler adverb openers
  for (const re of FILLER_ADVERB_OPENERS) {
    if (re.test(text)) {
      add(
        "filler-adverb",
        "warn",
        "Delete leading filler adverbs ('Easily', 'Simply', 'Seamlessly') and start with the verb."
      );
      break;
    }
  }

  // 12. Decorative emoji prefix in UI
  if (isUiFile && EMOJI_PREFIX_PATTERN.test(text)) {
    add(
      "emoji-chrome",
      "error",
      "Remove decorative emoji prefixes from UI headings, buttons, and labels."
    );
  }

  // 13. Monospace / tactical eyebrows
  if (
    isUiFile &&
    (MONO_EYEBROW_TEXT.test(text) ||
      (/\bfont-mono\b/.test(className) && /\buppercase\b/.test(className) && /\/\/|—/.test(text)))
  ) {
    add(
      "monospace-eyebrow",
      "error",
      "Remove decorative monospace/tactical eyebrow labels above sections or cards."
    );
  }

  // 14. Fake telemetry (pulsing dot / static status badge)
  if (isUiFile) {
    const isPulsing = /\banimate-(?:pulse|ping)\b/.test(className);
    const isStaticStatus = STATIC_BADGE_WORDS.test(text);
    if ((isPulsing && isStaticStatus) || /\bsystem\s+(?:ready|status:\s*optimal)\b/i.test(text)) {
      add(
        "fake-telemetry",
        "error",
        "Reserve badges and pulse animations for abnormal or in-flight states, not static pages."
      );
    }
  }

  // 15. Redundant placeholders
  if (kind === "prop:placeholder") {
    if (/\bask\s+me\s+anything\b/i.test(text)) {
      add(
        "redundant-placeholder",
        "warn",
        "Replace 'Ask me anything' with a concrete example query."
      );
    } else if (/^enter\s+your\s+/i.test(text) && text.split(/\s+/).length >= 4) {
      add(
        "redundant-placeholder",
        "warn",
        "Use a short format example or leave the placeholder empty instead of repeating the label."
      );
    }
  }

  // 16. Em-dash pivot
  if (text.includes("—")) {
    const dashCount = (text.match(/—/g) || []).length;
    if (isUiFile || dashCount > 1) {
      add(
        "em-dash-pivot",
        "warn",
        "Replace em-dash pivots with a period, comma, or shorter direct phrase."
      );
    }
  }

  // 17. Exclamation marks in routine app UI
  if (
    isUiFile &&
    mode === "app" &&
    // `!deckId`, `!==` and `counts[i]!` are JSX code left in the text.
    /(?<!\])!(?![\w=(!])/.test(text) &&
    !kind.startsWith("prop:aria") &&
    text.length > 3
  ) {
    add(
      "routine-exclamation",
      "warn",
      "Avoid exclamation marks in routine app UI states, settings, and errors."
    );
  }

  // 18. Separator characters. UI files get the middot check from SOURCE_RULES.
  //     Pipes are skipped in JSON (vue-i18n plurals) and titles ("Page | Site").
  if (
    isUiFile
      ? PIPE_SEPARATOR_PATTERN.test(text) &&
        !MACHINE_TEXT_KINDS.has(kind) &&
        kind !== "title" &&
        kind !== "prop:title"
      : kind.startsWith("json:") && SEPARATOR_PATTERN.test(text)
  ) {
    add("separator-characters", "error", SEPARATOR_MESSAGE);
  }

  if (isUiFile && !MACHINE_TEXT_KINDS.has(kind)) {
    // 19. Zero-padded numbering
    if (ZERO_PADDED_PATTERN.test(text)) {
      add(
        "zero-padded-number",
        "error",
        "Drop zero-padded numbering; use an ordered list when order matters."
      );
    }

    // 20. All-caps copy. Needs two words and one of 5+ letters so acronyms pass.
    if (/\s/.test(text) && text === text.toUpperCase() && /[A-Z]{5,}/.test(text)) {
      add("all-caps", "warn", "Write in sentence case.");
    }
  }

  // Headings in app screens name a thing. Docs and landing pages may use "How it works".
  if (isUiFile && mode === "app" && HEADING_TAGS.has(kind) && CLAUSE_HEADING_PATTERN.test(text)) {
    add("clause-heading", "warn", 'Name the thing with a noun ("Channels", not "Where you get them").');
  }
  if (PERSONIFIED_PATTERN.test(text)) {
    add("personified-product", "warn", "Say what the software does; it has no thoughts or posture.");
  }
  if (VAGUE_ERROR_PATTERN.test(text)) {
    add("vague-error", "error", "Say what failed and how to recover.");
  }
  if (UNSOURCED_PROOF_PATTERN.test(text)) {
    add("unsourced-proof", "warn", "Remove the claim unless it is real and names a source.");
  }
  if (isUiFile && PLACEHOLDER_DATA_PATTERN.test(text)) {
    add("placeholder-data", "warn", "Replace starter content with real or realistic data.");
  }
  if (isUiFile && (kind === "a" || kind === "link" || kind === "button") && /→$|^→\s*\S/.test(text)) {
    add("arrow-label", "warn", "Remove the arrow from the label.");
  }

  // 21. Vague buttons
  if (BUTTON_KINDS.has(kind) && VAGUE_BUTTON_PATTERN.test(text)) {
    add("vague-button", "error", 'Name the exact action ("Create key").');
  }

  // 22. Text under an input
  if (SUBLABEL_KINDS.has(kind)) {
    add(
      "input-sublabel",
      "warn",
      "Give an input one label. Keep text below it only for an error; move the rest to a tooltip."
    );
  }

  // 23. Standalone meta-subtitle in JSON/props (e.g. settings.subtitle: "Manage your ...")
  if (
    (kind.includes("subtitle") || kind.includes("description") || kind.includes("helperText")) &&
    SUBTITLE_ECHO_OPENERS.some((re) => re.test(text))
  ) {
    add(
      "heading-subtitle-echo",
      mode === "app" ? "error" : "warn",
      "Cut redundant subtitle text that narrates what the screen or setting already implies."
    );
  }
}

function checkUiStructure(elements, mode, findings, filePath) {
  for (let i = 0; i < elements.length; i++) {
    const cur = elements[i];

    // Check pulsing sibling dot next to static badge text (e.g. <span className="animate-pulse" /> ACTIVE)
    if (
      BADGE_TAGS.has(cur.tagLower) &&
      STATIC_BADGE_WORDS.test(cur.text) &&
      /\banimate-(?:pulse|ping)\b/.test(cur.className)
    ) {
      findings.push({
        file: filePath,
        line: cur.line,
        severity: "error",
        rule: "fake-telemetry",
        message: "Do not animate or display perpetual status badges on normal states.",
        snippet: truncateSnippet(cur.text),
      });
    }

    const { base } = classTokens(cur.className);
    if (
      mode === "app" &&
      (HEADING_TAGS.has(cur.tagLower) || SUBTITLE_TAGS.has(cur.tagLower)) &&
      base.some((t) => /^max-w-(?!full$|none$)/.test(t))
    ) {
      findings.push({
        file: filePath,
        line: cur.line,
        severity: "warn",
        rule: "text-max-width",
        message: "Let text use the width of the page container.",
        snippet: truncateSnippet(cur.text),
      });
    }

    if (!HEADING_TAGS.has(cur.tagLower)) continue;

    const prev = i > 0 ? elements[i - 1] : null;
    const next = i + 1 < elements.length ? elements[i + 1] : null;

    const prevIsEyebrow =
      prev &&
      cur.line - prev.endLine <= 4 &&
      !HEADING_TAGS.has(prev.tagLower) &&
      !STATIC_BADGE_WORDS.test(prev.text) &&
      prev.text.split(/\s+/).length <= 6 &&
      (/\buppercase\b|\btracking-|\beyebrow\b|\bkicker\b/.test(prev.className) ||
        (prev.text === prev.text.toUpperCase() && /[A-Z]{3,}/.test(prev.text)));

    const nextIsSubtitle =
      next &&
      next.line - cur.endLine <= 4 &&
      SUBTITLE_TAGS.has(next.tagLower);

    // 1. 3-Layer Title Stack: Eyebrow + Heading + Subtitle
    if (prevIsEyebrow && nextIsSubtitle) {
      findings.push({
        file: filePath,
        line: prev.line,
        severity: "error",
        rule: "three-tier-title-stack",
        message:
          "Avoid 3-tier title stacks (eyebrow + heading + explanatory subtitle). Use one plain heading and show content first.",
        snippet: truncateSnippet(`${prev.text} / ${cur.text} / ${next.text}`),
      });
    } else if (prevIsEyebrow && mode === "app") {
      findings.push({
        file: filePath,
        line: prev.line,
        severity: "warn",
        rule: "unnecessary-eyebrow",
        message: "Drop category eyebrows above headings.",
        snippet: truncateSnippet(`${prev.text} -> ${cur.text}`),
      });
    }

    // 2. Heading-Subtitle Echo
    if (nextIsSubtitle) {
      const startsWithMeta = SUBTITLE_ECHO_OPENERS.some((re) => re.test(next.text));
      const isConfirm = cur.text.endsWith("?"); // the consequence belongs here
      const isEmptyState = /^no\s+[^.!?]{1,40}\b(?:yet|found|configured|created|available)\.?$/i.test(
        next.text
      );
      const wordCount = next.text.split(/\s+/).length;
      const echoOverlap = echoRatio(cur.text, next.text);
      if (startsWithMeta || (mode === "app" && !isEmptyState && !isConfirm && wordCount >= 6 && echoOverlap >= 0.5)) {
        findings.push({
          file: filePath,
          line: next.line,
          severity: mode === "app" ? "error" : "warn",
          rule: "heading-subtitle-echo",
          message:
            "Subtitle restates or narrates the heading. Delete it unless it states a non-obvious constraint or side effect.",
          snippet: truncateSnippet(`${cur.text} -> ${next.text}`),
        });
      }
    }
  }
}

function checkSource(clean, findings, filePath) {
  const add = (index, snippet, rule, severity, message) => {
    findings.push({
      file: filePath,
      line: getLineNumber(clean, index),
      severity,
      rule,
      message,
      snippet: truncateSnippet(snippet),
    });
  };

  // <h1>Analytics that <em>just works</em></h1>. A whole-heading wrapper is fine.
  const accentRe =
    /<h[12]\b[^>]*>((?:(?!<\/h[12]>)[\s\S])*?)<(?:em|i|mark|span)\b([^>]*)>(?:(?!<\/h[12]>)[\s\S])*<\/h[12]>/g;
  let heading;
  while ((heading = accentRe.exec(clean)) !== null) {
    const tagIsAccent = /<(?:em|i|mark)\b/.test(heading[0]);
    const { base } = classTokens(extractAttr(heading[2], "className") || extractAttr(heading[2], "class") || "");
    if (stripMarkupTags(heading[1]) && (tagIsAccent || base.some((t) => ACCENT_TEXT_TOKEN.test(t)))) {
      add(heading.index, stripMarkupTags(heading[0]), "accented-headline", "warn", "Style the whole headline the same.");
    }
  }

  const lines = clean.split("\n");
  let offset = 0;
  for (const line of lines) {
    for (const { rule, severity, re, message } of SOURCE_RULES) {
      if (re.test(line)) add(offset, line, rule, severity, message);
    }
    offset += line.length + 1;
  }

  // className="...", class="...", :class="...", className={cn("...", active && "...")}
  const classRe =
    /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{((?:[^{}]|\{[^{}]*\})*)\})/g;
  let match;
  while ((match = classRe.exec(clean)) !== null) {
    const value = match[1] ?? match[2] ?? match[3] ?? "";
    const { raw, base } = classTokens(value);
    const report = (...args) => add(match.index, value, ...args);

    if (base.includes("uppercase")) {
      report("all-caps", "warn", "Write in sentence case.");
    }
    if (base.some((t) => LEFT_BORDER_TOKEN.test(t)) && base.some((t) => COLOR_BORDER_TOKEN.test(t))) {
      report("accent-left-border", "error", "Remove the colored left border.");
    }
    if (base.some((t) => EFFECT_TOKEN.test(t))) {
      report("decorative-effect", "warn", "Remove decorative gradients and glows.");
    }
    if (base.includes("transition-all")) {
      report("transition-all", "warn", "Name the properties that change.");
    }
    if (base.some((t) => LAYOUT_TRANSITION_TOKEN.test(t))) {
      report("layout-animation", "warn", "Animate transform or opacity; this moves the layout on every frame.");
    }
    if (base.includes("ease-in")) {
      report("ease-in", "warn", "Use ease-out; ease-in starts slowly and feels late.");
    }
    // Dialogs and panels take focus from code, so only controls need a visible ring.
    const tag = clean.slice(Math.max(0, match.index - 600), match.index).match(/<([A-Za-z][\w.]*)(?![\s\S]*<[A-Za-z])/)?.[1] ?? "";
    if (
      FOCUSABLE_TAG.test(tag) &&
      base.some((t) => t === "outline-none" || t === "outline-hidden") &&
      !raw.some((t) => FOCUS_STYLE_TOKEN.test(t))
    ) {
      report("removed-focus", "warn", "Add a visible focus-visible style.");
    }
    // Small and round, so skeleton avatars using animate-pulse pass.
    const isDot =
      base.includes("rounded-full") && base.some((t) => /^(?:size|w|h)-(?:1|1\.5|2|2\.5|3)$/.test(t));
    if (base.includes("animate-ping") || (isDot && base.includes("animate-pulse"))) {
      report("fake-telemetry", "error", "Remove the pulsing dot.");
    }
    if (raw.some((t) => WEIGHT_VARIANT_TOKEN.test(t)) || WEIGHT_CONDITION.test(value)) {
      report(
        "weight-shift",
        "error",
        "Don't change font weight on hover or selection; it shifts the layout. Use color or background."
      );
    }
  }
}

export function lintFile(filePath, options = {}) {
  const ext = path.extname(filePath).toLowerCase();
  if (!SUPPORTED_EXTS.has(ext)) return [];

  if (ext === ".json" && SKIP_JSON_BASENAMES.has(path.basename(filePath).toLowerCase())) {
    return [];
  }

  const source = fs.readFileSync(filePath, "utf8");
  const mode = inferMode(filePath, options.mode || "auto");
  const findings = [];

  if (ext === ".json") {
    const items = extractJsonStrings(source);
    for (const item of items) {
      checkString(item, mode, false, findings, filePath);
    }
  } else if (ext === ".md" || ext === ".mdx") {
    const items = extractMarkdownStrings(source);
    for (const item of items) {
      checkString(item, mode, false, findings, filePath);
    }
  } else {
    const { elements, strings, nested, clean } = extractUiItems(source, ext);
    checkUiStructure(elements, mode, findings, filePath);
    checkSource(clean, findings, filePath);
    for (const n of nested) {
      findings.push({ ...n, file: filePath, snippet: truncateSnippet(n.snippet) });
    }
    for (const item of strings) {
      checkString(item, mode, true, findings, filePath);
    }
  }

  // One "rather than" is ordinary English. Models use it about four times as often as people.
  const prose = source.replace(/`[^`\n]*`/g, (m) => " ".repeat(m.length));
  const frames = [...prose.matchAll(/\brather\s+than\b|\bless\s+(?:like|about)\b[^.!?\n]{2,60}\bmore\s+(?:like|about)\b/gi)];
  if (frames.length >= 3 && source.split(/\s+/).length / frames.length < 400) {
    findings.push({
      file: filePath,
      line: getLineNumber(source, frames[0].index),
      severity: "warn",
      rule: "contrast-frame",
      message: `"rather than" or "less X, more Y" appears ${frames.length} times. State the choice; drop the rejected option.`,
      snippet: frames[0][0],
    });
  }

  // Deduplicate identical (file, line, rule) hits and sort by line number
  const seen = new Set();
  return findings
    .filter((f) => {
      const key = `${f.file}:${f.line}:${f.rule}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.line - b.line || (a.severity === b.severity ? 0 : a.severity === "error" ? -1 : 1));
}

function collectFiles(targets, extraIgnores = []) {
  const files = [];
  const ignoreMatchers = extraIgnores.map((p) => p.toLowerCase());

  function walk(target) {
    const stat = fs.statSync(target);
    if (stat.isFile()) {
      files.push(target);
      return;
    }
    if (!stat.isDirectory()) return;

    for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
      if (DEFAULT_IGNORE_DIRS.has(entry.name)) continue;
      const full = path.join(target, entry.name);
      if (ignoreMatchers.some((ig) => full.toLowerCase().includes(ig))) continue;
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())) {
        files.push(full);
      }
    }
  }

  for (const t of targets) {
    if (!fs.existsSync(t)) {
      console.error(`Path not found: ${t}`);
      process.exit(2);
    }
    walk(t);
  }
  return files;
}

// ---------------------------------------------------------------------------
// CLI Entrypoint
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  const opts = { mode: "auto", format: "text", strict: false, ignores: [], targets: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--mode" && argv[i + 1]) {
      opts.mode = argv[++i];
    } else if (arg === "--format" && argv[i + 1]) {
      opts.format = argv[++i];
    } else if (arg === "--strict") {
      opts.strict = true;
    } else if (arg === "--ignore" && argv[i + 1]) {
      opts.ignores.push(argv[++i]);
    } else if (arg === "-h" || arg === "--help") {
      console.log(`Usage: plain-ui [options] <path...>

Options:
  --mode <auto|app|marketing>   Rule strictness profile (default: auto)
  --format <text|json>          Output format (default: text)
  --strict                      Exit non-zero on warnings as well as errors
  --ignore <substring>          Ignore paths containing substring (repeatable)
  -h, --help                    Show this help`);
      process.exit(0);
    } else {
      opts.targets.push(arg);
    }
  }
  return opts;
}

function runCli() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.targets.length === 0) {
    opts.targets.push(".");
  }

  const files = collectFiles(opts.targets, opts.ignores);
  const allFindings = [];
  for (const file of files) {
    allFindings.push(...lintFile(file, { mode: opts.mode }));
  }

  const errors = allFindings.filter((f) => f.severity === "error").length;
  const warnings = allFindings.filter((f) => f.severity === "warn").length;

  if (opts.format === "json") {
    console.log(
      JSON.stringify({ filesScanned: files.length, errors, warnings, findings: allFindings }, null, 2)
    );
  } else {
    for (const f of allFindings) {
      const rel = path.relative(process.cwd(), f.file) || f.file;
      const tag = f.severity === "error" ? "ERROR" : "WARN ";
      console.log(`${rel}:${f.line}  ${tag}  [${f.rule}]  ${f.message}`);
      console.log(`  "${f.snippet}"`);
    }
    console.log(
      `\nScanned ${files.length} file(s): ${errors} error(s), ${warnings} warning(s).`
    );
  }

  if (errors > 0 || (opts.strict && warnings > 0)) {
    process.exit(1);
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isDirectRun) {
  runCli();
}
