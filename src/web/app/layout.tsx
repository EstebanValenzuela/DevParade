import type { Metadata } from "next";
import { Oxanium } from "next/font/google";
import "./globals.css";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevParade — Developer Portfolio",
  description:
    "A developer portfolio for projects, ideas, and digital solutions built with care.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oxanium.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
