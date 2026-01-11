import { notFound } from "next/navigation";
<<<<<<< HEAD
import { getDictionary, locales } from "@/i18n";
import type { IntegrationsPageDictionary, Locale } from "@/i18n/types";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowRight, BarChart3, Bot, Code, CreditCard, Database, Mic, Shield, Sparkles, Users, Zap } from "lucide-react";
=======
import { PageTemplate } from "@/components/pages/page-template";
import { getDictionary, locales } from "@/i18n";
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6

interface LocaleIntegrationsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function LocaleIntegrationsPage({ params }: LocaleIntegrationsPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
<<<<<<< HEAD
  const normalizedLocale = locales.find((l) => l === locale) as Locale | undefined;
=======
  const normalizedLocale = locales.find((l) => l === locale);
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
  
  if (!normalizedLocale) {
    notFound();
  }

  const dictionary = getDictionary(normalizedLocale);
<<<<<<< HEAD
  return <IntegrationsPage dictionary={dictionary.pages.integrations} locale={normalizedLocale} />;
=======
  return <PageTemplate dictionary={dictionary.pages.integrations} locale={normalizedLocale} />;
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleIntegrationsPageProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
<<<<<<< HEAD
  const normalizedLocale = locales.find((l) => l === locale) as Locale | undefined;
  
  if (!normalizedLocale) {
    return {
      title: "Integrations - RTVox",
      description: "Connect with your favorite tools",
    };
=======
  const normalizedLocale = locales.find((l) => l === locale);
  
  if (!normalizedLocale) {
    return {
      title: "Integrations - ShipBase",
      description: "Connect with your favorite tools",
    };;
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
  }

  const dictionary = getDictionary(normalizedLocale);
  
  return {
<<<<<<< HEAD
    title: `${dictionary.pages.integrations.title} - RTVox`,
    description: dictionary.pages.integrations.subtitle,
  };
}

function IntegrationsPage({ dictionary, locale }: { dictionary: IntegrationsPageDictionary; locale: Locale }) {
  type IntegrationsUi = {
    badge: string;
    statsCategories: (count: number) => string;
    statsIntegrations: (count: number) => string;
    statsVoiceReady: string;
    popularViewDocs: string;
    popularViewDocsAria: (name: string) => string;
    exploreTitle: string;
    exploreSubtitle: string;
    docsButton: string;
    categoryItems: (count: number) => string;
    quickStartBadge: string;
  };

  const uiByLocale: Partial<Record<Locale, IntegrationsUi>> = {
    en: {
      badge: "RTVox Connectors",
      statsCategories: (count) => `${count} categories`,
      statsIntegrations: (count) => `${count} integrations`,
      statsVoiceReady: "Voice-ready workflows",
      popularViewDocs: "View docs",
      popularViewDocsAria: (name) => `View docs for ${name}`,
      exploreTitle: "Explore by category",
      exploreSubtitle: "Pick a stack. Plug it in. Ship audio workflows fast.",
      docsButton: "Docs",
      categoryItems: (count) => `${count} items`,
      quickStartBadge: "Quick start",
    },
    zh: {
      badge: "RTVox 连接器",
      statsCategories: (count) => `${count} 个分类`,
      statsIntegrations: (count) => `${count} 个集成`,
      statsVoiceReady: "语音工作流就绪",
      popularViewDocs: "查看文档",
      popularViewDocsAria: (name) => `查看 ${name} 文档`,
      exploreTitle: "按分类浏览",
      exploreSubtitle: "选择工具栈，一键接入，快速上线音频工作流。",
      docsButton: "文档",
      categoryItems: (count) => `${count} 项`,
      quickStartBadge: "快速开始",
    },
    es: {
      badge: "Conectores RTVox",
      statsCategories: (count) => `${count} categorías`,
      statsIntegrations: (count) => `${count} integraciones`,
      statsVoiceReady: "Workflows listos para voz",
      popularViewDocs: "Ver docs",
      popularViewDocsAria: (name) => `Ver docs de ${name}`,
      exploreTitle: "Explorar por categoría",
      exploreSubtitle: "Elige tu stack, conéctalo y lanza workflows de audio rápido.",
      docsButton: "Docs",
      categoryItems: (count) => `${count} elementos`,
      quickStartBadge: "Inicio rápido",
    },
    ar: {
      badge: "موصلات RTVox",
      statsCategories: (count) => `${count} فئات`,
      statsIntegrations: (count) => `${count} تكاملات`,
      statsVoiceReady: "جاهز لتدفقات العمل الصوتية",
      popularViewDocs: "عرض المستندات",
      popularViewDocsAria: (name) => `عرض مستندات ${name}`,
      exploreTitle: "استكشف حسب الفئة",
      exploreSubtitle: "اختر مكوّناتك، وصِلها، وأطلق تدفقات العمل الصوتية بسرعة.",
      docsButton: "مستندات",
      categoryItems: (count) => `${count} عناصر`,
      quickStartBadge: "بدء سريع",
    },
    id: {
      badge: "Konektor RTVox",
      statsCategories: (count) => `${count} kategori`,
      statsIntegrations: (count) => `${count} integrasi`,
      statsVoiceReady: "Siap untuk workflow suara",
      popularViewDocs: "Lihat docs",
      popularViewDocsAria: (name) => `Lihat docs untuk ${name}`,
      exploreTitle: "Jelajahi per kategori",
      exploreSubtitle: "Pilih stack, sambungkan, dan rilis workflow audio dengan cepat.",
      docsButton: "Docs",
      categoryItems: (count) => `${count} item`,
      quickStartBadge: "Mulai cepat",
    },
    pt: {
      badge: "Conectores RTVox",
      statsCategories: (count) => `${count} categorias`,
      statsIntegrations: (count) => `${count} integrações`,
      statsVoiceReady: "Workflows prontos para voz",
      popularViewDocs: "Ver docs",
      popularViewDocsAria: (name) => `Ver docs de ${name}`,
      exploreTitle: "Explorar por categoria",
      exploreSubtitle: "Escolha sua stack, conecte e envie workflows de áudio rápido.",
      docsButton: "Docs",
      categoryItems: (count) => `${count} itens`,
      quickStartBadge: "Início rápido",
    },
    fr: {
      badge: "Connecteurs RTVox",
      statsCategories: (count) => `${count} catégories`,
      statsIntegrations: (count) => `${count} intégrations`,
      statsVoiceReady: "Workflows audio prêts",
      popularViewDocs: "Voir la doc",
      popularViewDocsAria: (name) => `Voir la doc pour ${name}`,
      exploreTitle: "Explorer par catégorie",
      exploreSubtitle: "Choisissez une stack, branchez-la, et lancez des workflows audio rapidement.",
      docsButton: "Doc",
      categoryItems: (count) => `${count} éléments`,
      quickStartBadge: "Démarrage rapide",
    },
    ja: {
      badge: "RTVox コネクター",
      statsCategories: (count) => `${count} カテゴリ`,
      statsIntegrations: (count) => `${count} 件の連携`,
      statsVoiceReady: "音声ワークフローに最適",
      popularViewDocs: "ドキュメント",
      popularViewDocsAria: (name) => `${name} のドキュメントを見る`,
      exploreTitle: "カテゴリ別に探す",
      exploreSubtitle: "スタックを選んで接続し、音声ワークフローを素早くリリース。",
      docsButton: "ドキュメント",
      categoryItems: (count) => `${count} 件`,
      quickStartBadge: "クイックスタート",
    },
    ru: {
      badge: "Коннекторы RTVox",
      statsCategories: (count) => `${count} категорий`,
      statsIntegrations: (count) => `${count} интеграций`,
      statsVoiceReady: "Готово для голосовых сценариев",
      popularViewDocs: "Документация",
      popularViewDocsAria: (name) => `Документация для ${name}`,
      exploreTitle: "По категориям",
      exploreSubtitle: "Выберите стек, подключите и быстро запускайте аудио‑сценарии.",
      docsButton: "Документация",
      categoryItems: (count) => `${count} пунктов`,
      quickStartBadge: "Быстрый старт",
    },
    de: {
      badge: "RTVox Konnektoren",
      statsCategories: (count) => `${count} Kategorien`,
      statsIntegrations: (count) => `${count} Integrationen`,
      statsVoiceReady: "Sprach-Workflows bereit",
      popularViewDocs: "Doku ansehen",
      popularViewDocsAria: (name) => `Doku für ${name} ansehen`,
      exploreTitle: "Nach Kategorie entdecken",
      exploreSubtitle: "Stack auswählen, verbinden und Audio-Workflows schnell ausliefern.",
      docsButton: "Doku",
      categoryItems: (count) => `${count} Einträge`,
      quickStartBadge: "Schnellstart",
    },
  };

  const ui = uiByLocale[locale] ?? uiByLocale.en!;

  const homeLabelByLocale: Partial<Record<Locale, string>> = {
    en: "Home",
    zh: "首页",
    es: "Inicio",
    ar: "الرئيسية",
    id: "Beranda",
    pt: "Início",
    fr: "Accueil",
    ja: "ホーム",
    ru: "Главная",
    de: "Start",
  };

  const homeLabel = homeLabelByLocale[locale] ?? "Home";
  const homeHref = locale === "en" ? "/" : `/${locale}/`;

  const localizeHref = (href: string) => {
    if (!href) return href;
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("//") ||
      href.startsWith("mailto:")
    ) {
      return href;
    }
    if (!href.startsWith("/")) return href;
    return locale === "en" ? href : `/${locale}${href}`;
  };

  const getCategoryIcon = (iconName: string) => {
    const iconMap = {
      Shield: Shield,
      CreditCard: CreditCard,
      Database: Database,
      Bot: Bot,
      BarChart3: BarChart3,
      Mail: Users,
      Code: Code,
      Zap: Zap,
    } as const;

    const Icon = iconMap[iconName as keyof typeof iconMap] ?? Code;
    return <Icon className="h-5 w-5" />;
  };

  const getStatus = (status: string) => {
    const statusTextMap: Record<string, Partial<Record<Locale, string>>> = {
      available: {
        zh: "已集成",
        ja: "利用可能",
        en: "Available",
        es: "Disponible",
        fr: "Disponible",
        de: "Verfügbar",
        pt: "Disponível",
        ru: "Доступно",
        id: "Tersedia",
        ar: "متاح",
      },
      "coming-soon": {
        zh: "计划中",
        ja: "近日公開",
        en: "Coming Soon",
        es: "Próximamente",
        fr: "Bientôt disponible",
        de: "Bald verfügbar",
        pt: "Em breve",
        ru: "Скоро",
        id: "Segera hadir",
        ar: "قريباً",
      },
      beta: {
        zh: "测试版",
        ja: "ベータ版",
        en: "Beta",
        es: "Beta",
        fr: "Bêta",
        de: "Beta",
        pt: "Beta",
        ru: "Бета",
        id: "Beta",
        ar: "تجريبي",
      },
    };

    const statusStyle: Record<
      string,
      { label: string; variant: "default" | "secondary" | "outline"; className: string }
    > = {
      available: {
        label: statusTextMap.available[locale] ?? statusTextMap.available.en ?? "Available",
        variant: "default",
        className:
          "border-transparent bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
      },
      "coming-soon": {
        label: statusTextMap["coming-soon"][locale] ?? statusTextMap["coming-soon"].en ?? "Coming Soon",
        variant: "secondary",
        className: "bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-white/70",
      },
      beta: {
        label: statusTextMap.beta[locale] ?? statusTextMap.beta.en ?? "Beta",
        variant: "outline",
        className:
          "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200",
      },
    };

    return statusStyle[status] ?? { label: status, variant: "secondary", className: "" };
  };

  const totalIntegrations = dictionary.categories.reduce((acc, category) => acc + category.integrations.length, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-white selection:bg-blue-500/30 transition-colors duration-300">
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.10),transparent_55%)] dark:bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.20),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_70%,rgba(168,85,247,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_20%_70%,rgba(168,85,247,0.18),transparent_55%)]" />

        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex justify-center">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={homeHref}>{homeLabel}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{dictionary.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <Badge
                variant="secondary"
                className="gap-2 border border-neutral-200 bg-white/70 text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/80"
              >
                <Sparkles className="h-3 w-3 text-amber-500 dark:text-amber-300" />
                {ui.badge}
              </Badge>
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl leading-[0.95]">
              {dictionary.title}
            </h1>

            <div className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              <span
                className="glitch relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 text-balance"
                data-text={dictionary.subtitle}
              >
                {dictionary.subtitle}
              </span>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              {dictionary.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <div className="rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/80">
                <span className="font-semibold">{ui.statsCategories(dictionary.categories.length)}</span>
              </div>
              <div className="rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/80">
                <span className="font-semibold">{ui.statsIntegrations(totalIntegrations)}</span>
              </div>
              <div className="rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/80">
                <Mic className="mr-2 inline-block h-4 w-4 text-blue-600 dark:text-blue-300" />
                {ui.statsVoiceReady}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dictionary.popularIntegrations.title}</h2>
            <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">{dictionary.popularIntegrations.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dictionary.popularIntegrations.items.map((integration) => {
              const status = getStatus(integration.status);
              return (
                <div
                  key={integration.name}
                  className="rounded-2xl bg-gradient-to-r from-blue-500/15 via-purple-500/10 to-pink-500/15 p-[1px]"
                >
                  <Card className="h-full rounded-2xl border-0 bg-white/70 shadow-xl shadow-black/5 backdrop-blur-xl dark:bg-white/5 dark:shadow-none">
                    <CardHeader className="gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg">
                          <span className="text-lg font-semibold">{integration.name.charAt(0)}</span>
                        </div>
                        <Badge variant={status.variant} className={status.className}>
                          {status.label}
                        </Badge>
                      </div>
                      <div>
                        <CardTitle className="text-base">{integration.name}</CardTitle>
                        <CardDescription className="mt-1">{integration.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {integration.features.slice(0, 3).map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full bg-neutral-900/5 px-3 py-1 text-xs text-neutral-700 dark:bg-white/10 dark:text-white/70"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button asChild variant="ghost" className="px-0 text-sm">
                        <Link href={localizeHref("/docs")} aria-label={ui.popularViewDocsAria(integration.name)}>
                          {ui.popularViewDocs} <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{ui.exploreTitle}</h2>
            <p className="max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              {ui.exploreSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {dictionary.categories.map((category) => (
              <Card key={category.name} className="rounded-2xl border-neutral-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <CardHeader className="gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-black">
                        {getCategoryIcon(category.icon)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <CardDescription className="mt-1">{category.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-neutral-200 bg-white/50 text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                      {ui.categoryItems(category.integrations.length)}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {category.integrations.map((integration) => {
                    const status = getStatus(integration.status);
                    return (
                      <div key={integration.name} className="rounded-xl border border-neutral-200/60 bg-white/60 p-4 dark:border-white/10 dark:bg-black/30">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="truncate text-base font-semibold">{integration.name}</h3>
                              <Badge variant={status.variant} className={status.className}>
                                {status.label}
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{integration.description}</p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {integration.documentation ? (
                              <Button asChild variant="outline" size="sm">
                                <Link href={localizeHref(integration.documentation)}>{ui.docsButton}</Link>
                              </Button>
                            ) : null}
                          </div>
                        </div>

                        {integration.features?.length ? (
                          <>
                            <Separator className="my-4 bg-neutral-200/60 dark:bg-white/10" />
                            <div className="flex flex-wrap gap-2">
                              {integration.features.slice(0, 4).map((feature) => (
                                <span
                                  key={feature}
                                  className="rounded-full bg-neutral-900/5 px-3 py-1 text-xs text-neutral-700 dark:bg-white/10 dark:text-white/70"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </>
                        ) : null}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dictionary.gettingStarted.title}</h2>
            <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">{dictionary.gettingStarted.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dictionary.gettingStarted.steps.map((step) => (
              <Card
                key={step.step}
                className="rounded-2xl border-neutral-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
              >
                <CardHeader className="gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
                      <span className="text-sm font-semibold">{step.step}</span>
                    </div>
                    <Badge variant="secondary" className="bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-white/70">
                      <Zap className="h-3 w-3" />
                      {ui.quickStartBadge}
                    </Badge>
                  </div>
                  <div>
                    <CardTitle className="text-base">{step.title}</CardTitle>
                    <CardDescription className="mt-1">{step.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="overflow-x-auto rounded-xl border border-neutral-200/70 bg-white/60 p-4 text-xs text-neutral-700 dark:border-white/10 dark:bg-black/40 dark:text-white/70">
                    {step.code}
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-gradient-to-r from-blue-500/15 via-purple-500/10 to-pink-500/15 p-[1px]">
            <div className="rounded-3xl bg-white/70 px-8 py-12 text-center backdrop-blur-xl dark:bg-white/5">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dictionary.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">{dictionary.cta.subtitle}</p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-full px-8">
                  <Link href={localizeHref("/docs")}>
                    {dictionary.cta.primaryButton} <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-8">
                  <Link href={localizeHref("/contact")}>{dictionary.cta.secondaryButton}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
=======
    title: `${dictionary.pages.integrations.title} - ShipBase`,
    description: dictionary.pages.integrations.subtitle,
  };;
}
>>>>>>> 1fa60b3a19b695f0056e7d64f2f87a78547e75f6
