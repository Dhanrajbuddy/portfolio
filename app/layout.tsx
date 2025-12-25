import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ramavath Dhanraj - Software Developer (Laravel / PHP)",
  description:
    "Professional portfolio of Ramavath Dhanraj - Software Developer with 3.5+ years of experience in Laravel, PHP, scalable APIs, analytics integration, and containerized deployments.",
  keywords: [
    "software developer",
    "Laravel developer",
    "PHP developer",
    "backend developer",
    "API development",
    "PostgreSQL",
    "Docker",
    "WordPress",
    "portfolio",
  ],
  authors: [{ name: "Ramavath Dhanraj" }],
  openGraph: {
    title: "Ramavath Dhanraj - Software Developer (Laravel / PHP)",
    description:
      "Software Developer specializing in Laravel, PHP, scalable APIs, analytics integration, and Docker-based deployments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
