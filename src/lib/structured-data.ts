import { contact, getSite } from '@/content/site'
import { defaultLocale, localeTags, type Locale } from '@/i18n/config'
import { pageUrl } from '@/lib/alternates'
import { siteUrl } from '@/lib/site-url'

// JSON-LD for search engines. Other people in Nairobi share the name Charles
// Ndirangu, so every page points at one Person, by the same @id.
// Public profile facts only: no email, phone number or date of birth.

export const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`

/** Only what the projects on the Work page were built with. */
const knowsAbout = [
  'Point of sale systems',
  'Online shops',
  'M-Pesa Daraja payments',
  'C#',
  '.NET',
  'PostgreSQL',
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Supabase',
  'Python',
  'FastAPI',
  'TensorFlow',
]

/** The person and the site, on every page. `photo` is a path under public/. */
export function siteGraph(locale: Locale, photo?: string) {
  const { site } = getSite(locale)
  const [locality, country] = site.location.split(',').map((part) => part.trim())
  return [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: ['Chalo', 'Charles Ndirangu Mwangi'],
      jobTitle: site.role,
      description: site.personDescription,
      url: pageUrl(defaultLocale, '/'),
      address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: country },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Multimedia University of Kenya' },
      knowsAbout,
      ...(photo ? { image: `${siteUrl}${photo}` } : {}),
      sameAs: [contact.github, contact.linkedin].filter(Boolean),
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      url: pageUrl(locale, '/'),
      inLanguage: localeTags[locale],
      description: site.description,
      author: { '@id': personId },
    },
  ]
}

/** The About page is the profile of that person. */
export function profileGraph(locale: Locale, title: string) {
  const url = pageUrl(locale, '/about')
  return [
    {
      '@type': 'ProfilePage',
      '@id': `${url}#profile`,
      url,
      name: title,
      inLanguage: localeTags[locale],
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    },
  ]
}

/** A project page: where it sits on the site, and who made the project. */
export function projectGraph(
  locale: Locale,
  project: {
    slug: string
    title: string
    description: string
    tech: string[]
    /** Path under public/. */
    image?: string
    /** The Work page's name, for the breadcrumb. */
    workHeading: string
  }
) {
  const { ui } = getSite(locale)
  const url = pageUrl(locale, `/work/${project.slug}`)
  const crumbs = [
    { name: ui.homeLabel, item: pageUrl(locale, '/') },
    { name: project.workHeading, item: pageUrl(locale, '/work') },
    { name: project.title, item: url },
  ]
  return [
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
    },
    {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: project.title,
      description: project.description,
      url,
      inLanguage: localeTags[locale],
      keywords: project.tech.join(', '),
      ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
      author: { '@id': personId },
    },
  ]
}
