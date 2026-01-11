import { defaultLocale } from "@/i18n";
import LocaleSignupPage, { generateMetadata as generateLocaleMetadata } from "../[locale]/signup/page";

export default async function SignupPage() {
  return LocaleSignupPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

