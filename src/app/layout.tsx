import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Preloader } from "@/components/Preloader";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CityCare Pharmacy — Taramandal, Gorakhpur",
  description:
    "Authorized retail pharmacy serving Taramandal, Gorakhpur, Uttar Pradesh with genuine medicines, registered pharmacist guidance, drug licence verification, and quality healthcare essentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-[#F8FAF9] text-[#172B3A] overflow-x-hidden">
        <Preloader />
        {children}
        <FloatingContactButtons />
      </body>
    </html>
  );
}
