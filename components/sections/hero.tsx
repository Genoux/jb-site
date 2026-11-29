import Image from "next/image";
import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { ButtonLink, MaskedRise, MetaLabel } from "@/components/ui";
import heroPhoto from "@/public/images/hero-clouds.jpg";

export function Hero() {
  const t = useTranslations("hero");
  const taglineWords = t("tagline").split(" ");

  return (
    <GridRow id="top">
      <Cell className="h-[min(520px,70svh)] overflow-hidden">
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

        <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 md:px-8 md:pb-10">
          <MetaLabel>
            <MaskedRise index={0}>{t("role")}</MaskedRise>
          </MetaLabel>

          <div className="flex flex-col gap-10">
            <h1 className="max-w-[34ch] text-balance text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.1] font-medium tracking-[-0.045em]">
              {taglineWords.map((word, wordIndex) => (
                <span key={wordIndex}>
                  <MaskedRise index={wordIndex + 2}>{word}</MaskedRise>{" "}
                </span>
              ))}
            </h1>
            <div
              className="fade-in grid grid-cols-2 sm:flex"
              style={{ "--rise-index": taglineWords.length + 6 } as React.CSSProperties}
            >
              <ButtonLink href="#work" className="min-w-0 sm:min-w-44">
                {t("cta_work")}
              </ButtonLink>
              <ButtonLink href="#contact" className="-ml-px min-w-0 sm:min-w-44">
                {t("cta_contact")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Cell>
    </GridRow>
  );
}
