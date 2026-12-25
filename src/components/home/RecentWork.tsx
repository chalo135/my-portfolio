import Link from 'next/link'
import Image from 'next/image'
import Paper from '@/components/bench/Paper'
import Pill from '@/components/bench/Pill'
import Tape from '@/components/bench/Tape'
import type { HomeContent } from '@/content/home'
import { projectCount, type WorkProject } from '@/content/work'
import type { Locale } from '@/i18n/config'
import { localeHref } from '@/lib/locale-href'

/** Below the desk: three taped prints, so a phone sees real work too. */
export default function RecentWork({
  locale,
  copy,
  projects,
}: {
  locale: Locale
  copy: HomeContent['recent']
  projects: WorkProject[]
}) {
  return (
    <section aria-labelledby="recent-heading" className="mx-auto max-w-[1240px] px-4 pb-[90px] pt-10 sm:px-10">
      <h2 id="recent-heading" className="text-[clamp(36px,4vw,56px)] font-bold leading-[1.05] tracking-[-0.015em]">
        {copy.heading}
      </h2>
      <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 min-[860px]:grid-cols-3">
        {projects.map((project, i) => (
          // The middle one sits a little lower, like prints put down by hand.
          <li key={project.slug} className={i === 1 ? 'min-[860px]:mt-9' : undefined}>
            <Link href={localeHref('/work', locale)} className="group block">
              <Paper tilt={project.tilt} className="bench-lift px-[12px] pb-[16px] pt-[12px]">
                <Tape left="42%" rotate={-3} width={110} />
                {project.image ? (
                  <Image
                    src={project.image.src}
                    alt=""
                    width={1600}
                    height={800}
                    sizes="(min-width: 1240px) 360px, (min-width: 860px) 30vw, 100vw"
                    className="block aspect-[2/1] h-auto w-full object-cover"
                  />
                ) : (
                  <span aria-hidden className="block aspect-[2/1] w-full" style={{ backgroundColor: project.panel.bg }} />
                )}
              </Paper>
              <h3 className="mt-6 text-[26px] font-bold leading-tight underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-current">
                {project.title}
              </h3>
            </Link>
            <p className="mt-2 text-[17px] leading-[1.5] text-fg-muted">{project.descriptor}</p>
          </li>
        ))}
      </ul>
      <Pill href={localeHref('/work', locale)} className="mt-12 min-h-[50px]">
        {copy.all.replace('{count}', String(projectCount))}
      </Pill>
    </section>
  )
}
