import { notFound } from "next/navigation";
import { PageTemplate } from "@/components/pages/page-template";
import { getDictionary, locales } from "@/i18n";

interface LocaleStatusPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function LocaleStatusPage({ params }: LocaleStatusPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    notFound();
  }

  const dictionary = getDictionary(normalizedLocale);
  return <PageTemplate dictionary={dictionary.pages.status} locale={normalizedLocale} />;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleStatusPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    return {
<<<<<<< HEAD
      title: "Status - RTVox",
      description: "Current RTVox service health",
    };
=======
      title: "Service Status - ShipBase",
      description: "Real-time system status",
    };;
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
  }

  const dictionary = getDictionary(normalizedLocale);
  
  return {
<<<<<<< HEAD
    title: `${dictionary.pages.status.title} - RTVox`,
    description: dictionary.pages.status.subtitle,
  };
}
=======
    title: `${dictionary.pages.status.title} - ShipBase`,
    description: dictionary.pages.status.subtitle,
  };;
}
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
