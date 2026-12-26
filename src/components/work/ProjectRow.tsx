import type { CSSProperties, ReactNode } from 'react'
import Pill from '@/components/bench/Pill'
import HandNote from '@/components/bench/HandNote'
import type { WorkProject } from '@/content/work'
import { cn } from '@/lib/utils'
import ProjectPrint from './ProjectPrint'
import styles from './work.module.css'

/** One project: a taped print and its text. Every second row swaps sides. */
export default function ProjectRow({
  project,
  index,
  builtWith,
  visitSite,
  opensNewTab,
  page,
  children,
}: {
  project: WorkProject
  index: number
  builtWith: string
  visitSite: string
  opensNewTab: string
  /** The project's own page, for the projects that have one. */
  page?: { href: string; label: string }
  /** Full width, under the print and the text. */
  children?: ReactNode
}) {
  const swapped = index % 2 === 1

  return (
    <li
      data-desk-row
      className={cn(
        styles.row,
        'grid grid-cols-1 items-center gap-x-16 gap-y-10',
        swapped
          ? 'min-[860px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
          : 'min-[860px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
      )}
      style={{ '--tilt': project.tilt } as CSSProperties}
    >
      <div className={cn(styles.print, swapped && 'min-[860px]:order-2')}>
        <ProjectPrint project={project} sizes="(min-width: 1240px) 650px, (min-width: 860px) 55vw, 100vw" />
      </div>

      <div className="flex flex-col items-start gap-3">
        {project.tag ? (
          <HandNote size={26} decorative={false}>
            {project.tag}
          </HandNote>
        ) : null}
        <h2 className="text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.05] tracking-[-0.015em]">
          {project.title}
        </h2>
        <p className="text-[19px] leading-[1.5] text-fg-muted">{project.descriptor}</p>
        <p className="text-[15px] leading-[1.5]">
          <span className="text-fg-muted">{builtWith}:</span> {project.tech.join(', ')}
        </p>
        {page ? (
          <Pill href={page.href} className="mt-1">
            {page.label}
            <span className="sr-only">: {project.title}</span>
          </Pill>
        ) : null}
        {project.url ? (
          <Pill
            href={project.url}
            external
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1"
          >
            {visitSite}
            <span className="sr-only"> {opensNewTab}</span>
          </Pill>
        ) : null}
      </div>

      {children}
    </li>
  )
}
