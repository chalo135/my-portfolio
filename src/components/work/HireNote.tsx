'use client'

import StickyNote from '@/components/bench/StickyNote'
import Pill from '@/components/bench/Pill'
import { useSeen } from '@/lib/use-seen'
import type { HireCopy } from '@/content/work'
import styles from './work.module.css'

/**
 * The ask, right after the proof: a note pressed onto the desk below the last
 * project. It lands once, when it scrolls into view.
 */
export default function HireNote({
  copy,
  whatsappHref,
  contactHref,
}: {
  copy: HireCopy
  whatsappHref?: string
  contactHref: string
}) {
  const [ref, seen] = useSeen<HTMLElement>(0.6)
  return (
    <section ref={ref} aria-labelledby="hire-heading" className="flex justify-center pb-6 pt-[120px]">
      <div className={seen ? styles.stuck : undefined}>
        <StickyNote color="yellow" tilt={-1.5} className="max-w-[560px] px-7 pb-8 pt-7 sm:px-10">
          <h2 id="hire-heading" className="font-hand text-[clamp(34px,5vw,44px)] leading-[1.05]">
            {copy.heading}
          </h2>
          <p className="mt-3 text-[18px] leading-[1.5]">{copy.body}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {whatsappHref ? (
              <Pill href={whatsappHref} external target="_blank" rel="noopener noreferrer" variant="primary">
                {copy.whatsapp}
              </Pill>
            ) : null}
            <Pill href={contactHref} className="min-h-[50px] bg-paper hover:bg-paper/70">
              {copy.contact}
            </Pill>
          </div>
        </StickyNote>
      </div>
    </section>
  )
}
