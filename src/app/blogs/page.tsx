import { defaultLocale } from "@/i18n";
import LocaleBlogsPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/blogs/page";

export default async function BlogsPage() {
  return LocaleBlogsPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

