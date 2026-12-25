// The About page. The words live in about.en.ts / about.sw.ts; the one fact
// that is worked out rather than written, the months in, lives here.

import type { Locale } from '@/i18n/config'
import { aboutContent as en } from './about.en'
import { aboutContent as sw } from './about.sw'

/** The notebook rows, in the order each locale's `labels` lists them. */
export type FactKey = 'livesIn' | 'buildingSince' | 'speaks' | 'learning' | 'monthsIn'

export interface AboutCopy {
  heading: string
  /** The statement, before the name in Caveat. */
  statement: string
  /** Shown in Caveat, crimson, after `statement`. */
  statementName: string
  paragraphs: string[]
  photoAlt: string
  /** Handwritten, lower case. */
  photoCaption: string
  cvButton: string
  notebookTitle: string
  /** `{date}` becomes the build month, e.g. "November 2026". */
  updated: string
  labels: Record<FactKey, string>
  /** `monthsIn` is worked out from `firstClient`. */
  values: Record<Exclude<FactKey, 'monthsIn'>, string>
}

/** YYYY-MM. The month of the first freelance client. */
export const firstClient = '2025-04'

/** Shown under the notebook rows. Not translated. */
export const daxLine = 'Months in = DATEDIFF ( Chalo[FirstClient], TODAY (), MONTH )'

export const photoSrc = '/me/chalo.jpg'
export const cvHref = '/cv/charles-ndirangu-cv.pdf'

const dictionaries: Record<Locale, AboutCopy> = { en, sw }

export function getAboutCopy(locale: Locale): AboutCopy {
  return dictionaries[locale]
}

/** Nairobi is UTC+3 all year (no daylight saving). */
const NAIROBI_OFFSET_MS = 3 * 60 * 60 * 1000

/**
 * Months from `from` (YYYY-MM) to the Nairobi calendar month of `on`, counted
 * the way DATEDIFF counts them: the number of month ends in between.
 */
export function monthsSince(from: string, on: Date): number {
  const [year, month] = from.split('-').map(Number)
  const local = new Date(on.getTime() + NAIROBI_OFFSET_MS)
  return (local.getUTCFullYear() - year) * 12 + (local.getUTCMonth() + 1 - month)
}
