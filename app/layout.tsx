import type { Metadata } from "next";
import { Anton, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://subhamverma.vercel.app"),
  title: "Subham Verma — Full Stack & AI Developer",
  description:
    "Editorial, WebGL-driven portfolio of Subham Verma — Full Stack & AI Developer specializing in Next.js, MERN, and Gemini AI.",
  openGraph: {
    title: "Subham Verma — Full Stack & AI Developer",
    description:
      "Websites that bring motion & purpose. Next.js, MERN stack, and Gemini AI engineering.",
    url: "https://subhamverma.vercel.app",
    siteName: "Subham Verma",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subham Verma — Full Stack & AI Developer",
    description:
      "Editorial WebGL portfolio of Subham Verma — Full Stack & AI Developer.",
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
      className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--obsidian)] font-sans text-[var(--ink-primary)] antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        {children}
      </body>
    </html>
  );
}
