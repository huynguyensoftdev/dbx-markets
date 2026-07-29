import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Providers } from "@/lib/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/effects/ParticleField";
import { PageTransition } from "@/lib/PageTransition";
import "@rainbow-me/rainbowkit/styles.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DBX Markets — AI Agent Marketplace",
  description: "Discover, register, and verify AI agents on Mode Network. The first ERC-8004 AI agent marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ParticleField />
          <Providers>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="container mx-auto flex-1 px-4 py-8">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
