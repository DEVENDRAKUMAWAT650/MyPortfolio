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
  title: "Vishal Saini | AI/ML Engineer",
  description: "AI/ML Engineer passionate about Deep Learning and AI Agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#000000] text-white flex flex-col items-center py-14 px-4 sm:px-6 selection:bg-[#232326] selection:text-white`}
      >
        <div className="w-full max-w-[650px] space-y-4">
          {children}
        </div>
      </body>
    </html>
  );
}
