import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioData.seo.title,
  description: portfolioData.seo.description,
  keywords: [...portfolioData.seo.keywords],
  authors: [
    {
      name: portfolioData.identity.fullName,
      url: portfolioData.identity.githubUrl,
    },
  ],
  creator: portfolioData.identity.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolioData.seo.url,
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
    siteName: portfolioData.seo.title,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] antialiased selection:bg-[#E11D48]/35 selection:text-[#F5F5F5]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
