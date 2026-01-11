import { defaultLocale } from "@/i18n";
import LocaleOrdersPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/orders/page";

export default async function OrdersPage() {
  return LocaleOrdersPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}

