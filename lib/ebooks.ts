/**
 * Ebook catalog. One Ebook = one title, multiple language editions.
 * Add a new title by appending to EBOOKS; flip an edition's `available`
 * once its PDF lives in /public/ebooks/.
 */

export type EbookLang = "en" | "pt" | "de" | "he" | "ru"

export const LANG_LABEL: Record<EbookLang, string> = {
  en: "English",
  pt: "Português",
  de: "Deutsch",
  he: "עברית",
  ru: "Русский",
}

export const LANG_FLAG: Record<EbookLang, string> = {
  en: "🇬🇧",
  pt: "🇧🇷",
  de: "🇩🇪",
  he: "🇮🇱",
  ru: "🇷🇺",
}

export interface EbookEdition {
  lang: EbookLang
  available: boolean
  /** Public URL path under /public — only set when a PDF exists. */
  file?: string
  /** Public path to read the ebook in the browser (HTML render). */
  readPath?: string
  pages?: number
  sizeMb?: number
  publishedOn?: string
}

export interface Ebook {
  slug: string
  title: string
  subtitle?: string
  description: string
  /** Public URL path to the cover image. */
  cover: string
  editions: EbookEdition[]
}

export const EBOOKS: Ebook[] = [
  {
    slug: "move-better",
    title: "Move Better",
    subtitle: "An eating & movement routine",
    description:
      "After years in motion, I arrived at a simple formula that works for me. Here it is — read in 20 minutes, apply for the rest of your life.",
    cover: "/ebooks/move-better-en-cover-v2.jpg",
    editions: [
      {
        lang: "en",
        available: true,
        file: "/ebooks/move-better-en.pdf",
        readPath: "/ebook/move-better/read/en",
        pages: 15,
        sizeMb: 11,
        publishedOn: "2026-05-27",
      },
    ],
  },
  {
    slug: "open-hips",
    title: "Open Hips",
    subtitle: "4-week hip mobility program",
    description:
      "12 short workouts over 4 weeks, 4 moves each. Tap any exercise photo in the PDF to watch me demo it on YouTube.",
    cover: "/programs/hips/open-hips-cover.jpg",
    editions: [
      {
        lang: "en",
        available: true,
        file: "/programs/hips/lipemoves-open-hips.pdf",
        readPath: "/program/hips",
        pages: 13,
        sizeMb: 2,
        publishedOn: "2026-12-01",
      },
    ],
  },
  {
    slug: "open-shoulders",
    title: "Open Shoulders",
    subtitle: "4-week neck & shoulder program",
    description:
      "12 short workouts over 4 weeks, 4 moves each. Tap any exercise photo in the PDF to watch me demo it on YouTube.",
    cover: "/programs/shoulders/open-shoulders-cover.jpg",
    editions: [
      {
        lang: "en",
        available: true,
        file: "/programs/shoulders/lipemoves-open-shoulders.pdf",
        readPath: "/program/shoulders",
        pages: 13,
        sizeMb: 5,
        publishedOn: "2026-12-08",
      },
    ],
  },
]

export function getEbook(slug: string): Ebook | undefined {
  return EBOOKS.find((e) => e.slug === slug)
}

export function getEdition(
  ebook: Ebook,
  lang: EbookLang,
): EbookEdition | undefined {
  return ebook.editions.find((e) => e.lang === lang)
}
