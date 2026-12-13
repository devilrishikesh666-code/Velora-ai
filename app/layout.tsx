import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import GlowCursor from "@/components/effects/GlowCursor";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Velora — Cinematic AI Assistant",
  description: "Velora is a premium cinematic AI assistant for conversation, code, writing and mentorship. Made by Rishikesh.",
  authors: [{ name: "Rishikesh" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Velora — Cinematic AI Assistant",
    description: "A premium AI assistant with a designer's signature. Made by Rishikesh.",
    images: ["/og-image.svg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <GlowCursor />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
