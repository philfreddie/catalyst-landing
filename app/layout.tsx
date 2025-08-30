import type React from "react"
import type { Metadata } from "next"
import { Figtree } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Instrument_Serif } from "next/font/google"
import "./globals.css"

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Catalyst - Curated Tools Discovery",
  description: "Your hub for discovering the best websites and software. Hand-picked tools organized into simple categories, so you find exactly what you need in seconds.",
  generator: "freddiephilpot.dev",
  keywords: ["tools", "software", "discovery", "curated", "productivity", "apps", "websites"],
  authors: [{ name: "Freddie Philpot", url: "https://freddiephilpot.dev" }],
  creator: "Freddie Philpot",
  publisher: "Freddie Philpot",
  metadataBase: new URL("https://catalyst.freddiephilpot.dev"),
  openGraph: {
    title: "Catalyst - Curated Tools Discovery",
    description: "Your hub for discovering the best websites and software. Hand-picked tools organized into simple categories.",
    url: "https://catalyst.freddiephilpot.dev",
    siteName: "Catalyst",
    type: "website",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Catalyst Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Catalyst - Curated Tools Discovery",
    description: "Your hub for discovering the best websites and software. Hand-picked tools organized into simple categories.",
    images: ["/android-chrome-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#000000",
      },
    ],
  },
  manifest: "/site.webmanifest",
  themeColor: "#000000",
  colorScheme: "dark",
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <style>{`
html {
  font-family: ${figtree.style.fontFamily};
  --font-sans: ${figtree.variable};
  --font-mono: ${GeistMono.variable};
  --font-instrument-serif: ${instrumentSerif.variable};
}
        `}</style>
      </head>
      <body className={`${figtree.variable} ${instrumentSerif.variable}`}>{children}</body>
    </html>
  )
}
