import { defaultLocale } from "@/i18n";
import LocaleDocsPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/docs/page";

export default async function DocsPage() {
  return LocaleDocsPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

