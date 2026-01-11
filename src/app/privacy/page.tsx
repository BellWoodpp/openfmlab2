import { PageTemplate } from "@/components/pages/page-template";
import { defaultLocale, getDictionary } from "@/i18n";

export default function PrivacyPage() {
  const dictionary = getDictionary(defaultLocale);
  return <PageTemplate dictionary={dictionary.pages.privacy} locale={defaultLocale} />;
}

export function generateMetadata() {
  const dictionary = getDictionary(defaultLocale);

  return {
    title: `${dictionary.pages.privacy.title} - RTXox`,
    description: dictionary.pages.privacy.subtitle,
  };
}
