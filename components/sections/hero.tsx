import Image from "next/image";
import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { ArrowIcon, ButtonLink, MetaLabel, ParallaxLayer, RiseMask } from "@/components/ui";
import heroPhoto from "@/public/images/hero-storm.jpg";

export function Hero() {
  const t = useTranslations("hero");
  const taglineWords = t("tagline").split(" ");

  return (
    <GridRow id="top">
      {/* The nav rests over the top of this cell, so the cell is taller by the nav's height and its content starts below it. */}
      <Cell className="h-[calc(min(720px,86svh)+66px)] overflow-hidden bg-bg">
        <ParallaxLayer>
          <Image
            src={heroPhoto}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[center_40%] opacity-80"
          />
        </ParallaxLayer>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-bg/40 via-bg/30 via-40% to-cell to-97%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_50%_42%,transparent_25%,color-mix(in_oklab,var(--color-bg)_70%,transparent)_70%,var(--color-bg)_100%)]"
        />
        <div aria-hidden="true" className="film-grain absolute inset-0" />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 pt-[90px] pb-6 md:px-8 md:pb-10">
          <MetaLabel>
            <RiseMask index={0}>{t("role")}</RiseMask>
          </MetaLabel>

          <div className="flex flex-col gap-10">
            <h1 className="max-w-[30ch] text-balance font-pixel text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.05]">
              {taglineWords.map((word, wordIndex) => (
                <span key={wordIndex}>
                  <RiseMask index={wordIndex + 2}>{word}</RiseMask>{" "}
                </span>
              ))}
            </h1>
            <RiseMask block index={taglineWords.length + 4}>
              <div className="grid grid-cols-2 sm:flex">
                <ButtonLink href="#work" className="min-w-0 sm:min-w-44">
                  {t("cta_work")}
                  <ArrowIcon direction="down" className="size-4" />
                </ButtonLink>
                <ButtonLink href="#contact" className="-ml-px min-w-0 sm:min-w-44">
                  {t("cta_contact")}
                  <ArrowIcon direction="down" className="size-4" />
                </ButtonLink>
              </div>
            </RiseMask>
          </div>
        </div>
      </Cell>
    </GridRow>
  );
}
