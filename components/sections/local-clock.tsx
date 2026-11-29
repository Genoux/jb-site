"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useTranslations } from "next-intl";
import { HOME_TIME_ZONE } from "@/lib/site";

const subscribeToSeconds = (onTick: () => void) => {
  const intervalId = window.setInterval(onTick, 1000);
  return () => window.clearInterval(intervalId);
};

const getCurrentSecond = () => Math.floor(Date.now() / 1000);

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: HOME_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const zoneNameFormat = new Intl.DateTimeFormat("en-US", { timeZone: HOME_TIME_ZONE, timeZoneName: "short" });
const zoneOffsetFormat = new Intl.DateTimeFormat("en-US", { timeZone: HOME_TIME_ZONE, timeZoneName: "longOffset" });

const readZonePart = (format: Intl.DateTimeFormat, date: Date) =>
  format.formatToParts(date).find((part) => part.type === "timeZoneName")?.value ?? "";

// "GMT-05:00" → -5; plain "GMT" means UTC.
const parseOffsetHours = (longOffset: string) => {
  const match = longOffset.match(/([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  const [, sign, hours, minutes] = match;
  return (sign === "-" ? -1 : 1) * (Number(hours) + Number(minutes) / 60);
};

export function LocalClock() {
  const t = useTranslations("intro.clock");
  const currentSecond = useSyncExternalStore(subscribeToSeconds, getCurrentSecond, () => null);

  const now = currentSecond === null ? null : new Date(currentSecond * 1000);
  const timeText = now ? clockFormat.format(now) : "--:--:--";
  const zoneName = now ? readZonePart(zoneNameFormat, now) : "";
  const hoursFromVisitor = now
    ? parseOffsetHours(readZonePart(zoneOffsetFormat, now)) + now.getTimezoneOffset() / 60
    : null;

  const differenceText =
    hoursFromVisitor === null
      ? ""
      : hoursFromVisitor === 0
        ? t("same_zone")
        : t(hoursFromVisitor > 0 ? "ahead" : "behind", { hours: Math.abs(hoursFromVisitor) });

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-3">
        <p className="flex items-baseline gap-3">
          <time aria-label={timeText} className="flex text-5xl font-medium tracking-[-0.04em] tabular-nums md:text-6xl">
            {[...timeText].map((character, position) => (
              <RollingCharacter key={position} character={character} />
            ))}
          </time>
          <span className="text-sm text-muted">{zoneName}</span>
        </p>
        <p className="min-h-[1lh] text-sm text-body">{differenceText}</p>
      </div>
    </MotionConfig>
  );
}

function RollingCharacter({ character }: { character: string }) {
  if (!/\d/.test(character)) return <span aria-hidden="true">{character}</span>;

  return (
    <span aria-hidden="true" className="relative inline-block overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={character}
          className="inline-block"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {character}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
