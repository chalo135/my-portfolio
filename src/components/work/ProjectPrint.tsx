import Image from 'next/image'
import Paper from '@/components/bench/Paper'
import Tape from '@/components/bench/Tape'
import type { WorkProject } from '@/content/work'

/** A project's screenshot as a taped print, or its colour panel without one. */
export default function ProjectPrint({
  project,
  sizes,
  tilt = 0,
  priority = false,
  className,
}: {
  project: WorkProject
  /** How wide the print is on screen, for next/image. */
  sizes: string
  tilt?: number
  priority?: boolean
  className?: string
}) {
  return (
    <Paper tilt={tilt} className={className}>
      <div className="px-[14px] pb-[18px] pt-[14px]">
        <Tape left="40%" rotate={-3} />
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1600}
            height={800}
            sizes={sizes}
            priority={priority}
            className="block aspect-[2/1] h-auto w-full object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="flex aspect-[2/1] w-full items-end p-6 font-sans text-[28px] font-bold leading-tight"
            style={{ backgroundColor: project.panel.bg, color: project.panel.fg }}
          >
            {project.title}
          </div>
        )}
      </div>
    </Paper>
  )
}
