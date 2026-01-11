import { defaultLocale } from "@/i18n";
import LocalePaymentSuccessPage, {
  generateMetadata as generateLocaleMetadata,
} from "../../[locale]/payment/success/page";

type PaymentSuccessSearchParams = {
  request_id?: string;
  checkout_id?: string;
  order_id?: string;
  customer_id?: string;
  product_id?: string;
  signature?: string;
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: PaymentSuccessSearchParams;
}) {
  return LocalePaymentSuccessPage({
    params: Promise.resolve({ locale: defaultLocale }),
    searchParams: Promise.resolve(searchParams),
  });
}

export async function generateMetadata() {
  return generateLocaleMetadata({
    params: Promise.resolve({ locale: defaultLocale }),
    searchParams: Promise.resolve({}),
  });
}
