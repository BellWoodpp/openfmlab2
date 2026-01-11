import { defaultLocale } from "@/i18n";
import LocaleStatusPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/status/page";

export default async function StatusPage() {
  return LocaleStatusPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

