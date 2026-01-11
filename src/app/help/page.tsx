import { defaultLocale } from "@/i18n";
import LocaleHelpPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/help/page";

export default async function HelpPage() {
  return LocaleHelpPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

