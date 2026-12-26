import { Fragment } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageShell from '@/components/layout/PageShell'
import HandNote from '@/components/bench/HandNote'
import Pill from '@/components/bench/Pill'
import JsonLd from '@/components/seo/JsonLd'
import HireNote from '@/components/work/HireNote'
import ProjectPrint from '@/components/work/ProjectPrint'
import { whatsappUrl } from '@/content/contact'
import { getProjectPages, isProjectPage, projectPages } from '@/content/projects'
import { getWork, getWorkCopy, projectCount } from '@/content/work'
import { isLocale, type Locale } from '@/i18n/config'
import { alternatesFor } from '@/lib/alternates'
import { localeHref } from '@/lib/locale-href'
import { socialMetadata } from '@/lib/page-meta'
import { firstPublicFile } from '@/lib/public-file'
import { projectGraph } from '@/lib/structured-data'

type Params = { params: Promise<{ locale: string; slug: string }> }

/** One page per project in projects.ts; the layout adds the locales. */
export function generateStaticParams() {
  return projectPages.map(({ slug }) => ({ slug }))
}

/** Any other slug is a 404. */
export const dynamicParams = false

function find(locale: Locale, slug: string) {
  const base = projectPages.find((page) => page.slug === slug)
  const project = getWork(locale, (s) => firstPublicFile([`/work/${s}.webp`, `/work/${s}.jpg`])).find(
    (p) => p.slug === slug
  )
  return base && project ? { ...base, project } : undefined
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale) || !isProjectPage(slug)) return {}
  const { title, description } = getProjectPages(locale).pages[slug].meta
  const path = `/work/${slug}`
  return {
    title: { absolute: title },
    description,
    alternates: alternatesFor(path, locale),
    ...socialMetadata(locale, path, title, description, {
      path: `${path}/opengraph-image`,
      alt: getWorkCopy(locale).projects[slug].imageAlt,
    }),
  }
}

export default async function ProjectPage({ params }: Params) {
  const { locale, slug } = await params
  if (!isLocale(locale) || !isProjectPage(slug)) notFound()
  const found = find(locale, slug)
  if (!found) notFound()

  const { project, tech } = found
  const pages = getProjectPages(locale)
  const copy = pages.pages[slug]
  const { hire, heading: workHeading } = getWorkCopy(locale)

  return (
    <PageShell locale={locale}>
      <JsonLd graph={projectGraph(locale, { slug, title: project.title, description: copy.meta.description, tech, image: project.image?.src, workHeading })} />
      <article className="mx-auto max-w-[900px] px-4 pt-[50px] sm:px-10">
        <HandNote size={34} decorative={false}>
          {project.title}
        </HandNote>
        <h1 className="mt-3 text-balance text-[clamp(40px,6vw,76px)] font-bold leading-[1.02] tracking-[-0.015em]">
          {copy.heading}
        </h1>

        <ProjectPrint project={project} priority sizes="(min-width: 900px) 790px, 100vw" className="mt-14" tilt={project.tilt * 0.7} />

        <div className="mt-16 flex flex-col gap-[22px]">
          {copy.intro.map((text) => (
            <p key={text} className="max-w-[56ch] text-[19px] leading-[1.6]">
              {text}
            </p>
          ))}
          <h2 className="mt-6 text-[32px] font-bold leading-tight">{pages.hardPart}</h2>
          {copy.hardPart.map((text) => (
            <p key={text} className="max-w-[56ch] text-[19px] leading-[1.6]">
              {text}
            </p>
          ))}
          <p className="mt-2 text-[17px] leading-[1.5]">
            <span className="text-fg-muted">{pages.builtWith}:</span>
            {tech.map((tool, i) => (
              <Fragment key={tool}>
                {' '}
                <span className="whitespace-nowrap">
                  {tool}
                  {i < tech.length - 1 ? ',' : ''}
                </span>
              </Fragment>
            ))}
          </p>
          <Pill href={localeHref('/work', locale)} className="mt-2 min-h-[50px] self-start">
            {pages.back.replace('{count}', String(projectCount))}
          </Pill>
        </div>
      </article>

      <div className="px-4 pb-[90px] sm:px-10">
        <HireNote
          copy={hire}
          whatsappHref={whatsappUrl(hire.whatsappText)}
          contactHref={localeHref('/contact', locale)}
        />
      </div>
    </PageShell>
  )
}
