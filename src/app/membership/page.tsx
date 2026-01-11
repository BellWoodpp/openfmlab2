import { defaultLocale } from "@/i18n";
import LocaleMembershipPage, {
  generateMetadata as generateLocaleMetadata,
} from "../[locale]/membership/page";

export default async function MembershipPage() {
  return LocaleMembershipPage({ params: { locale: defaultLocale } });
}

export async function generateMetadata() {
  return generateLocaleMetadata({ params: { locale: defaultLocale } });
}

