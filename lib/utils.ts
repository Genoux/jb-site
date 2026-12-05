import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const displayUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** The last path segment of a profile link: https://github.com/someone → someone. */
export const handleOf = (href: string) => new URL(href).pathname.split("/").filter(Boolean).at(-1) ?? "";
