import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campath Lab | Cam Health Care Pvt. Ltd.",
  description:
    "Fully automated clinical diagnostic laboratory in Mohali offering precise, affordable, and trusted results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${lora.variable} ${sora.variable} antialiased`}>
        <Navbar />
        <main className="page-fade">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

