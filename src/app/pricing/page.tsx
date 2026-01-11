import { defaultLocale } from "@/i18n";
import LocalePricingPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/pricing/page";

export default async function PricingPage() {
  return LocalePricingPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

