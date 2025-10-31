import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "PlanetRise - RWA + GameFi Carbon Credit Platform",
  description: "Tokenize, trade, and retire verified carbon credits while growing your virtual planet. Join the fight against climate change through gamified sustainability.",
  keywords: [
    "carbon credits",
    "RWA tokens",
    "GameFi",
    "Hedera",
    "blockchain",
    "sustainability",
    "climate action",
    "NFT",
    "DeFi",
  ],
  authors: [{ name: "PlanetRise Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#22c55e",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "PlanetRise - Carbon Credit Platform",
    description: "Tokenize, trade, and retire verified carbon credits while growing your virtual planet.",
    url: "https://planetrise.io",
    siteName: "PlanetRise",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PlanetRise Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlanetRise - Carbon Credit Platform",
    description: "Tokenize, trade, and retire verified carbon credits while growing your virtual planet.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  );
}