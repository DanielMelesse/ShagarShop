import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AmharicFontLoader } from "@/components/AmharicFontLoader";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeaderNav } from "@/components/HeaderNav";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXTAUTH_URL?.trim() ||
  process.env.NEXT_PUBLIC_APP_URL?.trim() ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ShegerShop — Marketplace",
  description: "Discover and shop quality products from trusted sellers.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "ShegerShop",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#16a34a",
};

// No server session lookup here: reading auth cookies in the root layout made
// every route dynamic. The session loads client-side via SessionProvider, and
// role redirects are enforced in middleware.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} flex min-h-screen flex-col font-sans`}
        suppressHydrationWarning
      >
        <Providers>
          <AmharicFontLoader />
          <div className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
            <div className="relative z-20">
              <Header />
            </div>
            <div className="relative z-10">
              <HeaderNav />
            </div>
          </div>
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
