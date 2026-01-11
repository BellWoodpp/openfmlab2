import { notFound } from "next/navigation";
import { PageTemplate } from "@/components/pages/page-template";
import { getDictionary, locales } from "@/i18n";

interface LocalePrivacyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function LocalePrivacyPage({ params }: LocalePrivacyPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    notFound();
  }

  const dictionary = getDictionary(normalizedLocale);
  return <PageTemplate dictionary={dictionary.pages.privacy} locale={normalizedLocale} />;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePrivacyPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    return {
<<<<<<< HEAD
      title: "Privacy Policy - RTXox",
      description: "Your privacy matters",
    };
=======
      title: "Privacy Policy - ShipBase",
      description: "Your privacy matters",
    };;
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
  }

  const dictionary = getDictionary(normalizedLocale);
  
  return {
<<<<<<< HEAD
    title: `${dictionary.pages.privacy.title} - RTXox`,
    description: dictionary.pages.privacy.subtitle,
  };
}
=======
    title: `${dictionary.pages.privacy.title} - ShipBase`,
    description: dictionary.pages.privacy.subtitle,
  };;
}
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
