"use client";

import { useTranslations } from "next-intl";
import { Button, FadeUp, SectionLabel } from "@/components/ui";

const EMAIL_PARTS = ["john.olivierb", "@", "gmail.com"];
const getEmail = () => EMAIL_PARTS.join("");

export default function Contact() {
  const t = useTranslations("contact");

  const socials = [
    { label: "GitHub", handle: "@Genoux", href: "https://github.com/Genoux" },
    {
      label: "LinkedIn",
      handle: "jhnbrry",
      href: "https://www.linkedin.com/in/jhnbrry/",
    },
    { label: "CV", handle: t("cv_handle"), href: "/johnbarry-cv.pdf" },
  ];

  return (
    <section id="contact" className="border-t border-border px-8 py-32 md:px-16">
      <FadeUp>
        <SectionLabel className="mb-16">{t("heading")}</SectionLabel>
      </FadeUp>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
        <div className="flex flex-col gap-6">
          <FadeUp delay={0.05}>
            <p className="max-w-sm font-mono text-sm leading-[1.9] text-muted">
              {t("blurb")}
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Button
              variant="outline"
              size="mdWide"
              className="group mt-4"
              onClick={() => {
                window.location.href = `mailto:${getEmail()}`;
              }}
            >
              <span>{t("cta")}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Button>
          </FadeUp>
        </div>

        <div>
          <FadeUp delay={0.1}>
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
              {t("elsewhere")}
            </p>
            <div className="flex flex-col gap-3">
              {socials.map(({ label, handle, href }) => (
                <a
                  key={label}
                  href={href}
                  {...(label === "CV"
                    ? { download: "johnbarry-cv.pdf" }
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center justify-between border-b border-border pb-3 transition-colors duration-200 hover:border-border/60"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {label}
                  </span>
                  <span className="font-mono text-xs text-fg transition-colors duration-200 group-hover:text-accent">
                    {handle} →
                  </span>
                </a>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>

      <FadeUp delay={0.2}>
        <div className="mt-24 flex items-center justify-between border-t border-border pt-8">
          <span className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} John Barry
          </span>
          <span className="font-mono text-xs text-muted">{t("footer")}</span>
        </div>
      </FadeUp>
    </section>
  );
}
