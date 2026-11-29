import { GeistPixel } from "geist/font/pixel/variable";
import { Geist_Mono } from "next/font/google";

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const fontVariables = `${geistMono.variable} ${GeistPixel.variable}`;
