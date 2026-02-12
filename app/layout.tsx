import type { Metadata } from "next";
import { Syne, Outfit, JetBrains_Mono } from "next/font/google";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { AmbientBackground } from "@/components/effects/AmbientBackground";
import { LoadSequence } from "@/components/effects/LoadSequence";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Terminal } from "@/components/ui/Terminal";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ali Dakheel | Full-Stack & AI Engineer",
  description:
    "Full-stack developer and AI engineer building scalable enterprise systems. Expertise in Django, Next.js, RAG systems, and team leadership. Based in Bahrain.",
  keywords: [
    "Full Stack Developer",
    "AI Engineer",
    "Django",
    "Next.js",
    "RAG Systems",
    "Python",
    "React",
    "Bahrain",
  ],
  authors: [{ name: "Ali Dakheel" }],
  openGraph: {
    title: "Ali Dakheel | Full-Stack & AI Engineer",
    description:
      "Building scalable web applications and AI-powered systems. 2+ years architecting enterprise solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <LoadSequence />
        <AmbientBackground />
        <ScrollProgress />
        <CommandPalette />
        <Terminal />
        {children}
        <GrainOverlay />
      </body>
    </html>
  );
}
