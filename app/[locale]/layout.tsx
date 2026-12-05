import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { draftMode } from "next/headers";
import { PreviewBar } from "@/components/preview-bar";
import { isLocale, routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { isMaintenanceOn, isSiteHidden } from "@/lib/settings";
import { MAINTENANCE_PATH } from "@/lib/site";
import "../globals.css";

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return { title: t("title"), description: t("description") };
}

/**
 * Arms the scroll reveal in globals.css. It runs inline in <head> so the hidden state is in place before first
 * paint; set any later and the page shows finished, then blinks out and back in. Skipped for reduced motion,
 * and never set without JavaScript.
 */
const REVEAL_ARM_SCRIPT = `if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.setAttribute("data-motion", "");`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) redirect("/");
  if (await isSiteHidden()) redirect(MAINTENANCE_PATH);
  setRequestLocale(locale);
  const { isEnabled: isPreview } = await draftMode();

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_ARM_SCRIPT }} />
      </head>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {isPreview && <PreviewBar isMaintenanceOn={await isMaintenanceOn()} />}
      </body>
    </html>
  );
}
