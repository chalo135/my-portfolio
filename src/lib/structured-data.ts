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
