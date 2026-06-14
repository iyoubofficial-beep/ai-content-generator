import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Copyforge — AI Content Generator",
  description:
    "Generate on-brand marketing and social copy from a short brief, with tone and format controls. Built with Next.js, TypeScript and OpenAI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
