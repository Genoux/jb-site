import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GridFrame, GridSection, LatticeSpotlight } from "@/components/grid";
import { BottomBlur } from "@/components/ui";
import { About, Contact, Hero, Intro, SiteFooter, SiteNav, Work } from "@/components/sections";
import { isLocale } from "@/i18n/routing";
import { getProjects } from "@/lib/load-projects";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <GridFrame>
      <SiteNav />
      <main className="flex flex-col gap-px">
        <GridSection>
          <Hero />
          <Intro />
        </GridSection>
        <Work projects={getProjects(locale)} />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <BottomBlur />
      <LatticeSpotlight />
    </GridFrame>
  );
}
