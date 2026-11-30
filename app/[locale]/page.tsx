import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GridFrame, GridSection, LatticeSpotlight } from "@/components/grid";
import { BottomBlur } from "@/components/ui";
import { About, Hero, Intro, SiteFooter, SiteNav, Work } from "@/components/sections";
import { isLocale } from "@/i18n/routing";
import { getProjects } from "@/lib/load-projects";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) redirect("/");
  setRequestLocale(locale);

  return (
    <>
      {/* Outside the content layer so it stays pinned once the layer has scrolled away on small screens. */}
      <SiteNav />
      {/* No bottom gutter: the layer must end on the frame's border so the footer slides out from under a line. */}
      <div className="relative z-10 bg-bg px-2 sm:px-4 lg:px-6">
        <GridFrame className="rounded-t-none after:rounded-t-none after:border-t-0">
          <main className="flex flex-col gap-px">
            <GridSection>
              <Hero />
              <Intro />
            </GridSection>
            <Work projects={getProjects(locale)} />
            <About />
          </main>
        </GridFrame>
        <span id="contact" />
      </div>
      <SiteFooter />
      <BottomBlur />
      <LatticeSpotlight />
    </>
  );
}
