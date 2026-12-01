import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paul O'Connell — Senior Full Stack Developer",
  description:
    "Senior Full Stack Software Developer specialising in React, Next.js, Vue, Nuxt, TypeScript, Node.js and cloud infrastructure.",
  openGraph: {
    title: "Paul O'Connell — Senior Full Stack Developer",
    description:
      "Senior Full Stack Software Developer specialising in React, Next.js, Vue, Nuxt, TypeScript, Node.js and cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="above-grid flex-1" style={{ paddingTop: "64px" }}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
