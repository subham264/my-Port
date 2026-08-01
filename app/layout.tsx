import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Subham Verma | Full Stack & AI Developer",
  description:
    "Portfolio of Subham Verma - Full Stack & AI Developer specializing in Next.js, React, Node.js, MongoDB and AI integrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
