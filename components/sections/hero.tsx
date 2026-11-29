import Image from "next/image";
import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { ButtonLink, MetaLabel } from "@/components/ui";
import heroPhoto from "@/public/images/hero-clouds.jpg";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <GridRow id="top">
      <Cell className="h-[min(440px,64svh)] overflow-hidden">
        <Image
          src={heroPhoto}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="scale-105 object-cover object-[center_40%] opacity-55 blur-[4px] saturate-[.6] contrast-[.9]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-bg/25 via-bg/50 via-50% to-cell to-97%"
        />
        <div aria-hidden="true" className="film-grain absolute inset-0" />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 md:px-8 md:pb-9">
          <MetaLabel>{t("role")}</MetaLabel>

          <div className="flex flex-col gap-8">
            <h1 className="max-w-[34ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.045em]">
              {t("tagline")}
            </h1>
            <div className="grid grid-cols-2 sm:flex">
              <ButtonLink href="#work" className="min-w-0 sm:min-w-40">
                {t("cta_work")}
              </ButtonLink>
              <ButtonLink href="#contact" className="min-w-0 border-l-0 sm:min-w-40">
                {t("cta_contact")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Cell>
    </GridRow>
  );
}
