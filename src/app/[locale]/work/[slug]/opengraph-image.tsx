import { notFound } from 'next/navigation'
import { getProjectPages, isProjectPage, projectPages } from '@/content/projects'
import { getSite } from '@/content/site'
import { getWorkCopy } from '@/content/work'
import { isLocale, locales } from '@/i18n/config'
import { ogImageSize } from '@/lib/page-meta'
import { firstPublicFile } from '@/lib/public-file'
import { shareCard } from '@/lib/share-card'

export const size = ogImageSize
export const contentType = 'image/png'
export const dynamicParams = false

/** One share image per project and locale, generated at build time. */
export function generateStaticParams() {
  return locales.flatMap((locale) => projectPages.map(({ slug }) => ({ locale, slug })))
}

export default async function ProjectImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale) || !isProjectPage(slug)) notFound()
  return shareCard({
    locale,
    heading: getProjectPages(locale).pages[slug].heading,
    line: `${getWorkCopy(locale).projects[slug].title} | ${getSite(locale).site.name}`,
    // Satori reads JPEG, not WebP.
    print: firstPublicFile([`/work/${slug}.jpg`]),
  })
}
