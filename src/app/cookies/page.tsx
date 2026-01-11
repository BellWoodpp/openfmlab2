import { defaultLocale } from "@/i18n";
import LocaleCookiesPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/cookies/page";

export default async function CookiesPage() {
  return LocaleCookiesPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

