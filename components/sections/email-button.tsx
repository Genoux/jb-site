"use client";

import { getEmailAddress } from "@/lib/site";

type EmailButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

// The address is assembled only on click, so it never sits in the page for scrapers to read.
export function EmailButton({ type = "button", ...props }: EmailButtonProps) {
  return <button type={type} onClick={() => window.location.assign(`mailto:${getEmailAddress()}`)} {...props} />;
}
