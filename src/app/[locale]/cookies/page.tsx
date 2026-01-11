import { notFound } from "next/navigation";
import { PageTemplate } from "@/components/pages/page-template";
import { getDictionary, locales } from "@/i18n";

interface LocaleCookiesPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function LocaleCookiesPage({ params }: LocaleCookiesPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    notFound();
  }

  const dictionary = getDictionary(normalizedLocale);
  return <PageTemplate dictionary={dictionary.pages.cookies} locale={normalizedLocale} />;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleCookiesPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    return {
<<<<<<< HEAD
      title: "Cookie Policy - RTVox",
      description: "How RTVox uses cookies",
    };
=======
      title: "Cookie Policy - ShipBase",
      description: "How we use cookies",
    };;
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
  }

  const dictionary = getDictionary(normalizedLocale);
  
  return {
<<<<<<< HEAD
    title: `${dictionary.pages.cookies.title} - RTVox`,
    description: dictionary.pages.cookies.subtitle,
  };
}
=======
    title: `${dictionary.pages.cookies.title} - ShipBase`,
    description: dictionary.pages.cookies.subtitle,
  };;
}
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
