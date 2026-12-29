import { site } from "@/config/site";
import { SiteSchema } from "@/components/layout/site-schema";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { alexandriaArabic, alexandriaLatin, montserrat } from "@/app/fonts";
import { BottomBar } from "@/components/layout/bottom-bar";
import { LeadChannelCapture } from "@/components/layout/lead-channel-capture";
import { PageTransition } from "@/components/layout/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppProvider } from "@/components/layout/whatsapp-sheet";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { localeDir } from "@/lib/locale";

/** The message groups client components read (the chrome and the pause buttons); the rest stays on the server. */
const clientNamespaces = ["nav", "header", "megaMenu", "mobileMenu", "waSheet", "langToggle", "bottomBar", "video", "loops", "leadChannels"] as const;

/** Both locales are built ahead of time. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** The site title and description, per locale. */
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { metadataBase: new URL(site.url), title: { default: t("title"), template: `%s · ${t("title")}` }, description: t("description") };
}

/** The root layout: html with the locale's language and direction, the chrome around every page. */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();
  const clientMessages = Object.fromEntries(clientNamespaces.map((ns) => [ns, messages[ns]]));
  const t = await getTranslations("common");
  const meta = await getTranslations("meta");

  return (
    <html lang={locale} dir={localeDir(locale)} className={cn(montserrat.variable, alexandriaArabic.variable, alexandriaLatin.variable)}>
      <body>
        <SiteSchema locale={locale} description={meta("description")} />
        <NextIntlClientProvider messages={clientMessages}>
          <SmoothScroll>
            <WhatsAppProvider>
              <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-btn focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory"
              >
                {t("skipToContent")}
              </a>
              <SiteHeader />
              <PageTransition>
                <main id="main">{children}</main>
                <SiteFooter />
              </PageTransition>
              <BottomBar />
              <LeadChannelCapture />
            </WhatsAppProvider>
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
