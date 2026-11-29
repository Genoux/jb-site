"use client";

import { useSyncExternalStore } from "react";
import { getEmailAddress } from "@/lib/site";
import { ContactCell } from "./contact-cell";

const subscribeToNothing = () => () => {};

// The address is only assembled in the browser, so it never ships in the server-rendered HTML.
const useIsHydrated = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

export function EmailCell({ label, placeholder }: { label: string; placeholder: string }) {
  const isHydrated = useIsHydrated();
  const address = isHydrated ? getEmailAddress() : null;

  return (
    <ContactCell
      label={label}
      value={address ?? placeholder}
      isPrimary
      href={address ? `mailto:${address}` : undefined}
    />
  );
}
