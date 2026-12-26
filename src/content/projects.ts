// The project pages: /work/<slug>/. Locale-independent data lives here; the
// words live in projects.en.ts / projects.sw.ts. The title, tag, screenshot
// and alt text come from work.ts, so a project is described in one place.

import type { Locale } from '@/i18n/config'
import { projectPagesContent as en } from './projects.en'
import { projectPagesContent as sw } from './projects.sw'

export type ProjectPageSlug = 'salio' | 'pharimz' | 'kahawa-smart'

export interface ProjectPageCopy {
  meta: { title: string; description: string }
  heading: string
  /** Paragraphs under the screenshot. */
  intro: string[]
  /** Paragraphs under the `hardPart` subheading. */
  hardPart: string[]
}

export interface ProjectPagesCopy {
  hardPart: string
  builtWith: string
  /** The link back to Work. `{count}` becomes the number of projects. */
  back: string
  /** The pill on Work that opens a project's page. */
  howBuilt: string
  pages: Record<ProjectPageSlug, ProjectPageCopy>
}

/** `updated` is the day the page's content last changed: see `routes` in site.ts. */
export const projectPages: { slug: ProjectPageSlug; tech: string[]; updated: string }[] = [
  { slug: 'salio', tech: ['C#', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Docker'], updated: '2026-12-26' },
  { slug: 'pharimz', tech: ['React', 'Node.js', 'Express', 'Supabase', 'M-Pesa Daraja'], updated: '2026-12-26' },
  { slug: 'kahawa-smart', tech: ['Python', 'FastAPI', 'TensorFlow', 'JavaScript'], updated: '2026-12-26' },
]

const dictionaries: Record<Locale, ProjectPagesCopy> = { en, sw }

export function getProjectPages(locale: Locale): ProjectPagesCopy {
  return dictionaries[locale]
}

export function isProjectPage(slug: string): slug is ProjectPageSlug {
  return projectPages.some((page) => page.slug === slug)
}

/** `/work/salio`, without a locale, or undefined for a project with no page. */
export function projectPath(slug: string): string | undefined {
  return isProjectPage(slug) ? `/work/${slug}` : undefined
}
