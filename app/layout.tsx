import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
const heading = Outfit({ subsets: ["latin"], variable: "--font-heading" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = { title: "YUMIÉ — Frozen Treats & Desserts", description: "Fresh, creamy frozen yogurt and desserts. Build your own bowl and order via WhatsApp." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={`${heading.variable} ${body.variable}`}>{children}</body></html>);
}
