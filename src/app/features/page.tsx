import { defaultLocale } from "@/i18n";
import LocaleFeaturesPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/features/page";

export default async function FeaturesPage() {
  return LocaleFeaturesPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

