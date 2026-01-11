import enDictionary from "@/i18n/locales/en.json";
import zhDictionary from "@/i18n/locales/zh.json";
import jaDictionary from "@/i18n/locales/ja.json";
import esDictionary from "@/i18n/locales/es.json";
import arDictionary from "@/i18n/locales/ar.json";
import idDictionary from "@/i18n/locales/id.json";
import ptDictionary from "@/i18n/locales/pt.json";
import frDictionary from "@/i18n/locales/fr.json";
import ruDictionary from "@/i18n/locales/ru.json";
import deDictionary from "@/i18n/locales/de.json";
import {
  defaultLocale,
  locales,
  type AppDictionary,
  type Locale,
  type PartialAppDictionary,
} from "@/i18n/types";

<<<<<<< HEAD
const fallbackDictionary = enDictionary as unknown as AppDictionary;

const dictionaries: Partial<Record<Locale, PartialAppDictionary>> = {
  en: enDictionary as unknown as PartialAppDictionary,
  zh: zhDictionary as unknown as PartialAppDictionary,
  ja: jaDictionary as unknown as PartialAppDictionary,
  es: esDictionary as unknown as PartialAppDictionary,
  ar: arDictionary as unknown as PartialAppDictionary,
  id: idDictionary as unknown as PartialAppDictionary,
  pt: ptDictionary as unknown as PartialAppDictionary,
  fr: frDictionary as unknown as PartialAppDictionary,
  ru: ruDictionary as unknown as PartialAppDictionary,
  de: deDictionary as unknown as PartialAppDictionary,
=======
const fallbackDictionary = enDictionary as AppDictionary;

const dictionaries: Partial<Record<Locale, PartialAppDictionary>> = {
  en: enDictionary as AppDictionary,
  zh: zhDictionary as AppDictionary,
  ja: jaDictionary as AppDictionary,
  es: esDictionary as AppDictionary,
  ar: arDictionary as AppDictionary,
  id: idDictionary as AppDictionary,
  pt: ptDictionary as AppDictionary,
  fr: frDictionary as AppDictionary,
  ru: ruDictionary as AppDictionary,
  de: deDictionary as AppDictionary,
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

const maybeStructuredClone = (globalThis as {
  structuredClone?: <T>(value: T) => T;
}).structuredClone;

function cloneDeep<T>(value: T): T {
  if (typeof maybeStructuredClone === "function") {
    return maybeStructuredClone(value);
  }

  return JSON.parse(JSON.stringify(value)) as T;
}

function mergeDeep<T>(target: T, source?: PartialAppDictionary): T {
  if (!source) {
    return target;
  }

  const stack: Array<{ target: Record<string, unknown>; source: Record<string, unknown> }> = [];

  if (isPlainObject(target) && isPlainObject(source)) {
    stack.push({ target: target as Record<string, unknown>, source: source as Record<string, unknown> });
  }

  while (stack.length > 0) {
    const { target: currentTarget, source: currentSource } = stack.pop()!;

    for (const [key, value] of Object.entries(currentSource)) {
      if (value === undefined) {
        continue;
      }

      const existing = currentTarget[key];

      if (isPlainObject(existing) && isPlainObject(value)) {
        stack.push({
          target: existing as Record<string, unknown>,
          source: value,
        });
      } else {
        currentTarget[key] = value as unknown;
      }
    }
  }

  return target;
}

<<<<<<< HEAD
function splitHeroTitle(title: string): { line1: string; line2: string; tagline: string } {
  const separators = [",", " — ", " - ", ":", "："];

  for (const separator of separators) {
    if (!title.includes(separator)) continue;
    const parts = title.split(separator).map((part) => part.trim()).filter(Boolean);
    if (parts.length < 2) continue;

    const line1 = parts[0] ?? "";
    const tagline = parts.slice(1).join(separator.trim()) || "";
    return { line1, line2: "", tagline };
  }

  return { line1: title, line2: "", tagline: "" };
}

function ensureDerivedHomeFields(dictionary: AppDictionary) {
  const home = dictionary.home as unknown as Record<string, unknown>;

  if (typeof home.heroBadge !== "string" || home.heroBadge.trim().length === 0) {
    home.heroBadge = typeof home.badgeLabel === "string" ? home.badgeLabel : "";
  }

  const heroTitle = typeof home.heroTitle === "string" ? home.heroTitle : "";
  const { line1, line2, tagline } = splitHeroTitle(heroTitle);

  if (typeof home.heroHeadlineLine1 !== "string" || home.heroHeadlineLine1.trim().length === 0) {
    home.heroHeadlineLine1 = line1;
  }

  if (typeof home.heroHeadlineLine2 !== "string" || home.heroHeadlineLine2.trim().length === 0) {
    home.heroHeadlineLine2 = line2;
  }

  if (typeof home.heroTagline !== "string" || home.heroTagline.trim().length === 0) {
    home.heroTagline = tagline;
  }

  if (typeof home.heroLead !== "string" || home.heroLead.trim().length === 0) {
    home.heroLead = typeof home.heroDescription === "string" ? home.heroDescription : "";
  }

  if (typeof home.ttsSectionTitle !== "string" || home.ttsSectionTitle.trim().length === 0) {
    home.ttsSectionTitle = typeof home.sampleVoicesTitle === "string" ? home.sampleVoicesTitle : "";
  }
}

=======
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
export function getDictionary(locale: Locale = defaultLocale): AppDictionary {
  const base = cloneDeep(fallbackDictionary);
  const dictionary = dictionaries[locale];

  if (!dictionary) {
<<<<<<< HEAD
    ensureDerivedHomeFields(base);
    return base;
  }

  const merged = mergeDeep(base, dictionary);
  ensureDerivedHomeFields(merged);
  return merged;
=======
    return base;
  }

  return mergeDeep(base, dictionary);
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
}

export { defaultLocale, locales };
export type { Locale, AppDictionary } from "@/i18n/types";
export type {
  AuthPanelDictionary,
  HomeDictionary,
  RichText,
  RichTextSegment,
} from "@/i18n/types";
