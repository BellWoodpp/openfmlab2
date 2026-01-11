import { defaultLocale } from "@/i18n";
import LocaleTermsPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/terms/page";

export default async function TermsPage() {
  return LocaleTermsPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

