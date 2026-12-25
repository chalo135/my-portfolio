import type { MetadataRoute } from 'next'
import { routes } from '@/content/site'
import { locales } from '@/i18n/config'
import { pageUrl, languagesFor } from '@/lib/alternates'

// Generated once at build time and served as a static file.
export const dynamic = 'force-static'

/** Every page, in every locale. Stays at src/app/ so it serves /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map(({ path, updated }) => ({
      url: pageUrl(locale, path),
      alternates: { languages: languagesFor(path) },
      lastModified: updated,
    }))
  )
}
