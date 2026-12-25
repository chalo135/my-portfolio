'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { prefersCalm } from '@/lib/use-seen'

const START_AFTER = 900
const EACH = 1000

/**
 * Real project screenshots on the drawn laptop's screen. It runs through them
 * once in under five seconds, stops on the first, and only moves again while
 * someone points at the laptop or tabs to it. A slideshow that never stops gets
 * ignored, and WCAG 2.2.2 asks for a pause button past five seconds.
 *
 * Until it starts, and with no JavaScript, the drawing's lines of code show.
 */
export default function LaptopScreen({ shots }: { shots: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  // How many screens have been shown. 0 = still the lines of code.
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const box = ref.current
    const link = box?.closest('a')
    if (!box || !link || shots.length === 0) return
    if (prefersCalm()) {
      setShown(1)
      return
    }

    let timer = 0
    const next = () => setShown((count) => count + 1)
    const stop = () => window.clearInterval(timer)
    const run = (turns = Infinity) => {
      stop()
      let left = turns
      timer = window.setInterval(() => {
        next()
        if (--left <= 0) stop()
      }, EACH)
    }
    const play = () => {
      if (shots.length < 2) return
      next()
      run()
    }

    // The first pass, once the laptop is really on screen (it is hidden on phones).
    let wait = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      wait = window.setTimeout(() => {
        next()
        run(shots.length > 1 ? shots.length : 0)
        if (shots.length < 2) stop()
      }, START_AFTER)
    })
    observer.observe(box)

    link.addEventListener('pointerenter', play)
    link.addEventListener('pointerleave', stop)
    link.addEventListener('focus', play)
    link.addEventListener('blur', stop)
    return () => {
      stop()
      window.clearTimeout(wait)
      observer.disconnect()
      link.removeEventListener('pointerenter', play)
      link.removeEventListener('pointerleave', stop)
      link.removeEventListener('focus', play)
      link.removeEventListener('blur', stop)
    }
  }, [shots])

  const at = (count: number) => (count - 1) % shots.length

  return (
    // The screen's place in the 364 x 240 drawing.
    <div
      ref={ref}
      className="absolute overflow-hidden rounded-[6px]"
      style={{ left: '3.85%', top: '5%', width: '92.3%', height: '51.67%' }}
    >
      {shots.map((src, i) => {
        const current = shown > 0 && at(shown) === i
        const previous = shown > 1 && at(shown - 1) === i
        return (
          <Image
            // A new key replays the reveal each time this screen comes round.
            key={current ? `${src}-${shown}` : src}
            src={src}
            alt=""
            width={672}
            height={336}
            sizes="336px"
            className={`absolute inset-0 h-full w-full object-cover object-top ${current ? 'screen-in z-[2]' : previous ? 'z-[1]' : 'opacity-0'}`}
          />
        )
      })}
    </div>
  )
}
