import { defaultLocale } from "@/i18n";
import LocaleProfilePage, { generateMetadata as generateLocaleMetadata } from "../[locale]/profile/page";

export default async function ProfilePage() {
  return LocaleProfilePage({ params: { locale: defaultLocale } });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: { locale: defaultLocale } });
}

