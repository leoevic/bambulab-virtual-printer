// Display-only localization. Never rewrites values, protocol JSON or user labels.
import { messages, templates, errors } from "./locales.js";
import * as german from "./locales.de.js";
const storageKey = "bambulab-virtual-printer.language";
const languages = ["de", "zh-CN", "en"];
let language = "de";
try {
  const saved = localStorage.getItem(storageKey);
  if (languages.includes(saved)) language = saved;
} catch {
  /* Storage may be disabled. */
}
const textSources = new WeakMap(),
  attributeSources = new WeakMap();
const normalize = (value) => String(value).replace(/\s+/g, " ").trim();
const quote = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Lookup tables for the languages translated from the Chinese source text.
function buildTable(messages, templates) {
  const vocabulary = Object.keys(messages)
    .filter((key) => /[\u3400-\u9fff]/u.test(key))
    .sort((a, b) => b.length - a.length);
  return {
    messages,
    terms: new RegExp(vocabulary.map(quote).join("|"), "gu"),
    dynamic: templates.map(([zh, target]) => ({
      target,
      regex: new RegExp(
        "^" + quote(zh).replace(/\\\{\d+\\\}/g, "(.+?)") + "$",
        "u",
      ),
    })),
  };
}
const tables = {
  en: buildTable(messages, templates),
  de: buildTable(german.messages, german.templates),
};
const errorPairs = Object.entries(errors);
export function getLanguage() {
  return language;
}
export function translate(value) {
  const text = normalize(value);
  if (!text) return value;
  if (text === "AMS Lite") return "AMS lite";
  const pick = (de, zh, en) => ({ de, "zh-CN": zh, en })[language];
  if (text === "fixture")
    return pick(german.messages.fixture, "内置素材", "Built-in sample");
  if (text === "Unknown")
    return pick(german.messages.Unknown, "未知", "Unknown");
  const socketCode = /(?:WinError|Errno) (10048|10013|10049|98|13)/.exec(text);
  if (socketCode) {
    const code = socketCode[1],
      occupied = ["10048", "98"].includes(code),
      denied = ["10013", "13"].includes(code);
    const kind = occupied ? 0 : denied ? 1 : 2;
    return pick(
      `${["Port bereits belegt", "Zugriff verweigert", "Bind-Adresse nicht verfügbar"][kind]} (${code}); Port und Berechtigungen prüfen.`,
      `${["端口已被占用", "权限不足", "监听地址不可用"][kind]}（${code}），请检查端口和权限。`,
      `${["Address already in use", "Permission denied", "Bind address unavailable"][kind]} (${code}); check the service port and permissions.`,
    );
  }
  const startup =
    /^(mqtt|ftps|rtsps|jpeg) could not start: (.+)\. Check port usage and permissions\.$/.exec(
      text,
    );
  if (startup && language !== "en") {
    const service = startup[1].toUpperCase(),
      reason = translate(startup[2]);
    return pick(
      `${service} konnte nicht gestartet werden: ${reason} Portbelegung und Berechtigungen prüfen.`,
      `${service} 启动失败：${reason}。请检查端口占用和权限。`,
    );
  }
  if (language !== "en") {
    const exact = language === "de" ? german.errors : errors;
    if (exact[text]) return exact[text];
    const option =
      /^(fps|delaySeconds|dropAfter|fragmentBytes) must be an integer (\d+)\.\.(\d+)$/.exec(
        text,
      );
    if (option) {
      const [, name, min, max] = option;
      return pick(
        `${{ fps: "Bildrate", delaySeconds: "Verzögerung des ersten Bilds", dropAfter: "Bilder bis zur Trennung", fragmentBytes: "TCP-Fragmentgröße" }[name]} muss eine ganze Zahl von ${min} bis ${max} sein`,
        `${{ fps: "帧率", delaySeconds: "首帧延迟", dropAfter: "断流前帧数", fragmentBytes: "TCP 分片字节" }[name]}应为 ${min}–${max} 范围内的整数`,
      );
    }
    const range = /^Expected integer (\d+)\.\.(\d+)$/.exec(text);
    if (range)
      return pick(
        `Bitte eine ganze Zahl von ${range[1]} bis ${range[2]} eingeben`,
        `请输入 ${range[1]}–${range[2]} 范围内的整数`,
      );
    if (language === "zh-CN") return value;
  }
  const table = tables[language];
  if (table.messages[text]) return table.messages[text];
  const error = errorPairs.find(([, zh]) => zh === text);
  if (error) return language === "de" ? german.errors[error[0]] : error[0];
  for (const entry of table.dynamic) {
    const match = entry.regex.exec(text);
    if (match)
      return entry.target.replace(/\{(\d+)\}/g, (_, n) =>
        translate(match[Number(n) + 1]),
      );
  }
  return text
    .replace(table.terms, (key) => table.messages[key])
    .replace(/：/g, ": ")
    .replace(/；/g, "; ")
    .replace(/（/g, " (")
    .replace(/）/g, ")");
}
const excluded = "[data-i18n-skip], pre, code, textarea, script, style";
function ignored(element) {
  return !element || !!element.closest(excluded);
}
function localizeText(node, force = false) {
  if (ignored(node.parentElement)) return;
  const prior = textSources.get(node);
  if (!force && prior?.rendered === node.data) return;
  const source = prior?.rendered === node.data ? prior.source : node.data;
  const rendered = translate(source);
  textSources.set(node, { source, rendered });
  if (node.data !== rendered) node.data = rendered;
}
export function sourceText(element) {
  if (!element) return "";
  return [...element.childNodes]
    .map((node) =>
      node.nodeType === Node.TEXT_NODE
        ? (textSources.get(node)?.source ?? node.data)
        : sourceText(node),
    )
    .join("");
}
export function setLocalizedText(element, value) {
  const source = String(value),
    rendered = String(translate(source));
  if (element.textContent !== rendered) element.textContent = rendered;
  if (element.firstChild?.nodeType === Node.TEXT_NODE)
    textSources.set(element.firstChild, { source, rendered });
}
function localizeAttributes(element, force = false) {
  if (!element || element.closest("[data-i18n-skip], pre, code, script, style"))
    return;
  let records = attributeSources.get(element);
  if (!records) {
    records = new Map();
    attributeSources.set(element, records);
  }
  for (const name of ["aria-label", "title", "placeholder", "alt"]) {
    if (
      !element.hasAttribute(name) ||
      element.getAttribute("data-i18n-skip-attrs")?.split(" ").includes(name)
    )
      continue;
    const value = element.getAttribute(name),
      prior = records.get(name);
    if (!force && prior?.rendered === value) continue;
    const source = prior?.rendered === value ? prior.source : value,
      rendered = translate(source);
    records.set(name, { source, rendered });
    if (value !== rendered) element.setAttribute(name, rendered);
  }
}
function localize(root, force = false) {
  if (root.nodeType === Node.TEXT_NODE) {
    localizeText(root, force);
    return;
  }
  if (
    root.nodeType !== Node.ELEMENT_NODE &&
    root.nodeType !== Node.DOCUMENT_NODE
  )
    return;
  if (root.nodeType === Node.ELEMENT_NODE) {
    localizeAttributes(root, force);
    if (ignored(root)) return;
  }
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    {
      acceptNode: (node) => {
        if (node.nodeType === Node.ELEMENT_NODE && ignored(node)) {
          localizeAttributes(node, force);
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    },
  );
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.TEXT_NODE) localizeText(node, force);
    else localizeAttributes(node, force);
  }
}
export function setLanguage(value) {
  if (!languages.includes(value)) return;
  language = value;
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    /* Keep an in-memory choice if storage is unavailable. */
  }
  document.documentElement.lang = value;
  const picker = document.getElementById("languagePicker");
  if (picker) picker.value = value;
  localize(document.documentElement, true);
  window.dispatchEvent(
    new CustomEvent("ui-language-change", { detail: value }),
  );
}
function start() {
  document.documentElement.lang = language;
  const label = document.createElement("label");
  label.className = "language-picker";
  const text = document.createElement("span");
  text.textContent = "界面语言";
  const picker = document.createElement("select");
  picker.id = "languagePicker";
  for (const [value, title] of [
    ["de", "Deutsch"],
    ["zh-CN", "简体中文"],
    ["en", "English"],
  ]) {
    const option = new Option(title, value);
    option.setAttribute("data-i18n-skip", "");
    picker.add(option);
  }
  picker.value = language;
  picker.onchange = () => setLanguage(picker.value);
  label.append(text, picker);
  document.querySelector("header")?.append(label);
  localize(document.documentElement, true);
  const pending = new Set();
  let queued = false;
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "childList")
        for (const node of record.addedNodes) pending.add(node);
      else pending.add(record.target);
    }
    if (!queued) {
      queued = true;
      queueMicrotask(() => {
        queued = false;
        const nodes = [...pending];
        pending.clear();
        for (const node of nodes) if (node.isConnected) localize(node);
      });
    }
  });
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "title", "placeholder", "alt"],
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", start, { once: true });
else start();
