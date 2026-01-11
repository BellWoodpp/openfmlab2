import { defaultLocale } from "@/i18n";
import LocaleIntegrationsPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/integrations/page";

export default async function IntegrationsPage() {
  return LocaleIntegrationsPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

