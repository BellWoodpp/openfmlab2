import { defaultLocale } from "@/i18n";
import LocalePaymentFailedPage, {
  generateMetadata as generateLocaleMetadata,
} from "../../[locale]/payment/failed/page";

export default async function PaymentFailedPage() {
  return LocalePaymentFailedPage({ params: Promise.resolve({ locale: defaultLocale }) });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: Promise.resolve({ locale: defaultLocale }) });
}
