import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prayers of St. Bridget",
  description: "The Fifteen Oos of St. Bridget of Sweden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} antialiased`}
    >
      <body className="bg-white text-gray-900 font-serif selection:bg-gray-200">
        {children}
      </body>
    </html>
  );
}
