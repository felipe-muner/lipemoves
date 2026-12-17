import type { Metadata, Viewport } from "next"
import { Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { GoogleAnalytics } from "@/components/google-analytics"
import { Providers } from "@/components/providers"


const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://lipemoves.com"),
  title: "Lipe Moves | Free mobility classes and programs",
  description:
    "Free follow-along mobility classes and 4-week programs with Felipe Muner. About 10 minutes, no equipment.",
  openGraph: {
    title: "Lipe Moves | Free mobility classes and programs",
    description:
      "A free 7-day mobility challenge, 4-week programs for hips and shoulders, and 100 squats a day for 100 days.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home.jpg"],
  },
  alternates: {
    canonical: "https://lipemoves.com",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Lipe CRM",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
