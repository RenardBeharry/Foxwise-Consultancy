// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Foxwise Consultancy | Blockchain & Web3 Experts",
  description: "Strategic blockchain consultancy, Web3 setup, seminars, and workshops.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-[#0A0A0A] text-white`}>
        {children}
      </body>
    </html>
  );
}