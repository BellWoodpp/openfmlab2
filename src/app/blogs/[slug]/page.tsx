import { defaultLocale } from "@/i18n";
import LocaleBlogDetailPage, {
  generateMetadata as generateLocaleMetadata,
} from "../../[locale]/blogs/[slug]/page";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return LocaleBlogDetailPage({
    params: Promise.resolve({ locale: defaultLocale, slug: resolvedParams.slug }),
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return generateLocaleMetadata({
    params: Promise.resolve({ locale: defaultLocale, slug: resolvedParams.slug }),
  });
}
