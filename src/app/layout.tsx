import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALMOST PARALLEL",
  description: "A naive architectural practice.",
};

export default function RootLayout({
  children,
  motif,
}: Readonly<{
  children: React.ReactNode;
  motif: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-inter">
        <Header />
        {children}
        {motif}
      </body>
    </html>
  );
}
