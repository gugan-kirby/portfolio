import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Mona_Sans, Geist_Mono } from "next/font/google";
import { IDENTITY } from "@/lib/content";
import { MOTION_HEAD_SCRIPT } from "@/lib/motion";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  title: `${IDENTITY.fullName} · ${IDENTITY.role}`,
  description: `${IDENTITY.current} in ${IDENTITY.location}, building live SaaS products end to end.`,
};

export const viewport: Viewport = { themeColor: "#101114", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${mona.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_HEAD_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
