"use client";

type EmailButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { emailParts: string[] };

// The address is assembled only on click, so it never sits in the page for scrapers to read.
export function EmailButton({ type = "button", emailParts, ...props }: EmailButtonProps) {
  return <button type={type} onClick={() => window.location.assign(`mailto:${emailParts.join("@")}`)} {...props} />;
}
