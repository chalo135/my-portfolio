import { notFound } from 'next/navigation'
import PageShell from '@/components/layout/PageShell'
import Desk from '@/components/home/Desk'
import RecentWork from '@/components/home/RecentWork'
import { getHome } from '@/content/home'
import { getSite } from '@/content/site'
import { getWork } from '@/content/work'
import { pageMetadata } from '@/lib/page-meta'
import { firstPublicFile, publicFileExists } from '@/lib/public-file'
import { isLocale } from '@/i18n/config'

export const generateMetadata = pageMetadata('home', '/')

const PHOTO = '/me/chalo.jpg'

/** On the laptop, in this order (it stops on the first), and below the desk. */
const SHOWN_PROJECTS = ['salio', 'pharimz', 'kahawa-smart']

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const copy = getHome(locale)
  const { site } = getSite(locale)
  // Checked at build time; until the photo exists the card shows the monogram.
  const photo = publicFileExists(PHOTO) ? PHOTO : undefined

  const projects = getWork(locale, (slug) => firstPublicFile([`/work/${slug}.webp`, `/work/${slug}.jpg`])).filter(
    ({ slug }) => SHOWN_PROJECTS.includes(slug)
  )
  const shots = projects.flatMap(({ image }) => (image ? [image.src] : []))

  return (
    <PageShell locale={locale}>
      <Desk locale={locale} copy={copy} status={site.status} photo={photo} shots={shots} />
      <RecentWork locale={locale} copy={copy.recent} projects={projects} />
    </PageShell>
  )
}
