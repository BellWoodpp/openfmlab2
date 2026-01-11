import { defaultLocale } from "@/i18n";
import LocaleContactPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/contact/page";

export default async function ContactPage() {
  return LocaleContactPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

