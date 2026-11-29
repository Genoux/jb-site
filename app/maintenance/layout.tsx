import type { Metadata } from "next";
import { geistMono } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "John Barry — Maintenance",
  robots: { index: false },
};

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={geistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
