import { TikTok_Sans } from "next/font/google"

// The width axis does the work: headlines stretch from narrow to wide as they arrive.
export const displayFont = TikTok_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-tiktok",
  display: "swap",
  adjustFontFallback: false,
})
