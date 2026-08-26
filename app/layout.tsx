import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getPortfolioContent } from "@/lib/content/get";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPortfolioContent();

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: content.site.seoTitle,
    description: content.site.seoDescription,
    authors: [{ name: content.site.name }],
    openGraph: {
      title: content.site.seoTitle,
      description: content.site.seoDescription,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: content.site.seoTitle,
      description: content.site.seoDescription,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
