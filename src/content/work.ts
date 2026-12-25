// The Work page: projects, in order, and the tech list.
// Locale-independent data lives here; titles, descriptors, image alt text and
// the page copy live in work.en.ts / work.sw.ts.

import type { Locale } from '@/i18n/config'
import { workContent as en } from './work.en'
import { workContent as sw } from './work.sw'

export interface WorkProject {
  slug: string
  title: string
  /** Whose work it is, handwritten above the title. */
  tag?: string
  descriptor: string
  /** What it was built with. */
  tech: string[]
  /** Live site. Only set for sites that load today. Never '#'. */
  url?: string
  /**
   * Screenshot at public/work/<slug>.webp (or .jpg), 1600×800. The page
   * checks for the file at build time; with none, the print shows the panel.
   */
  image?: { src: string; alt: string }
  /** The flat panel shown when there is no screenshot. */
  panel: { bg: string; fg: string }
  /** Degrees. */
  tilt: number
}

/** The Salio till. The numbers are in SalioTill.tsx. */
export interface TillCopy {
  intro: string
  button: string
  /** Handwritten, lower case. */
  note: string
  shop: string
  saleNumber: string
  item: string
  total: string
  left: string
  books: string
  account: string
  debit: string
  credit: string
  cash: string
  sales: string
  costOfGoods: string
  stockAccount: string
  balanced: string
  demo: string
  /** For screen readers. `{left}` and `{total}` are filled in. */
  announce: string
}

/** The note under the last project. */
export interface HireCopy {
  heading: string
  body: string
  whatsapp: string
  contact: string
  /** The message WhatsApp opens with. */
  whatsappText: string
}

export interface WorkCopy {
  heading: string
  /** Handwritten, lower case. */
  note: string
  /** Sticky note; `{count}` becomes the number of projects. */
  sticky: string
  visitSite: string
  opensNewTab: string
  /** Before a project's list of tools. */
  builtWith: string
  techHeading: string
  techIntro: string
  till: TillCopy
  hire: HireCopy
  /** Per slug. Leave `tag` out when it isn't settled whose work it is, and
   *  never call practice work a client's. */
  projects: Record<string, { title: string; tag?: string; descriptor: string; imageAlt: string }>
}

interface ProjectBase {
  slug: string
  url?: string
  tech: string[]
  panel: { bg: string; fg: string }
  tilt: number
}

/**
 * In this order. Pharimz Creatives has no `url`: the brief allowed the link
 * only if pharimzcreatives.co.ke works, and on 13 Nov 2026 it refused
 * the connection. Add it back here when the site is up.
 */
const projectBases: ProjectBase[] = [
  { slug: 'salio', tech: ['C#', '.NET', 'PostgreSQL'], panel: { bg: '#17202A', fg: '#FFD966' }, tilt: -1.6 },
  { slug: 'pharimz', tech: ['React', 'Node.js', 'Supabase'], panel: { bg: '#485461', fg: '#FFFFFF' }, tilt: 1.4 },
  { slug: 'jade-wears', tech: ['Next.js', 'TypeScript'], panel: { bg: '#FFC4BE', fg: '#17202A' }, tilt: -1.2 },
  { slug: 'kahawa-smart', tech: ['Python', 'FastAPI', 'TensorFlow'], panel: { bg: '#1F7A4D', fg: '#FFFFFF' }, tilt: 1.8 },
  { slug: 'car-moto', tech: ['Next.js', 'Supabase'], panel: { bg: '#C2CCD6', fg: '#17202A' }, tilt: -1.4 },
  { slug: 'agrofert', tech: ['Next.js'], panel: { bg: '#E3A92B', fg: '#17202A' }, tilt: 1.2 },
]

export const projectSlugs = projectBases.map((p) => p.slug)

const dictionaries: Record<Locale, WorkCopy> = { en, sw }

export function getWorkCopy(locale: Locale): WorkCopy {
  return dictionaries[locale]
}

/**
 * Projects for one locale. `imageFor` resolves a slug to a screenshot path
 * when one exists; the Work page passes a build-time file check, so this
 * module stays free of node:fs.
 */
export function getWork(
  locale: Locale,
  imageFor: (slug: string) => string | undefined = () => undefined
): WorkProject[] {
  const copy = dictionaries[locale]
  return projectBases.map((base) => {
    const text = copy.projects[base.slug]
    const src = imageFor(base.slug)
    return {
      ...base,
      title: text.title,
      tag: text.tag,
      descriptor: text.descriptor,
      image: src ? { src, alt: text.imageAlt } : undefined,
    }
  })
}

export const projectCount = projectBases.length

/* --- tech stickers ---------------------------------------------------------- */

export interface TechItem {
  name: string
  /** Devicon folder; the icon is public/icons/tech/<icon>.svg. */
  icon: string
}

/** Only tools used on a project above, or being learned: `techIntro` says so. */
export const techList: TechItem[] = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Express', icon: 'express' },
  { name: 'Python', icon: 'python' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'C#', icon: 'csharp' },
  { name: '.NET', icon: 'dotnetcore' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Linux', icon: 'linux' },
  { name: 'Nginx', icon: 'nginx' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub Actions', icon: 'githubactions' },
  { name: 'TensorFlow', icon: 'tensorflow' },
]

/** Sticker tilts, cycled. */
export const stickerTilts = [-6, 4, -3, 7, -5, 3, -7, 5, -2, 6, -4, 2]
