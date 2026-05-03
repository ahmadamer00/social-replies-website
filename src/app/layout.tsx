import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Social Replies — AI that replies to your Instagram DMs",
  description:
    "Social Replies uses AI to draft personalized responses to your Instagram messages. You approve, it sends. Train it once — it learns your voice forever.",
  openGraph: {
    title: "Social Replies — AI that replies to your Instagram DMs",
    description:
      "AI-drafted replies for Instagram DMs. Review before sending. 24/7 coverage.",
    siteName: "Social Replies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#0F172A] font-[Inter,system-ui,sans-serif]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
