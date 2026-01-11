import { defaultLocale } from "@/i18n";
import LocaleDashboardPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/dashboard/page";

export default async function DashboardPage() {
  return LocaleDashboardPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

