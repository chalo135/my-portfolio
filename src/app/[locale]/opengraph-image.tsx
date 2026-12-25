import { getSite } from '@/content/site'
import { locales, isLocale, defaultLocale } from '@/i18n/config'
import { ogImageSize } from '@/lib/page-meta'
import { shareCard, shareCardAlt } from '@/lib/share-card'

export const size = ogImageSize
export const contentType = 'image/png'

/** One share image per locale, both generated at build time. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const dynamicParams = false

// Next reads one fixed alt from here. The pages state their own, per locale,
// in lib/page-meta.ts.
export const alt = shareCardAlt(defaultLocale)

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : defaultLocale
  const { site } = getSite(locale)
  return shareCard({ locale, heading: site.name, line: site.ogLine, photo: '/me/chalo.jpg' })
}
