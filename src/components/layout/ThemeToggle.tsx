'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { useExperience } from '@/providers/ExperienceProvider'
import { pillClasses } from '@/components/bench/Pill'
import { MoonIcon, SunIcon } from '@/components/bench/Icons'
import { cn } from '@/lib/utils'

/**
 * Day / night toggle, styled as a Pill: a moon by day, a sun by night. The new
 * theme splashes out from the middle of the button (see lib/theme-wipe.ts).
 * The theme itself was stamped on <html> by the pre-paint script, and CSS picks
 * the icon from it, so the right one shows from the first paint. Only the ARIA
 * state is JS-driven, after mount, so server and client render the same markup.
 */
export default function ThemeToggle({
  labels,
  className,
}: {
  labels: { toLight: string; toDark: string; generic: string }
  className?: string
}) {
  const { theme, toggleTheme } = useExperience()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // The button's middle, not the pointer, so the keyboard works the same.
  function onClick(e: MouseEvent<HTMLButtonElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={mounted ? (theme === 'dark' ? labels.toLight : labels.toDark) : labels.generic}
      aria-pressed={mounted ? theme === 'dark' : undefined}
      className={cn(pillClasses('default'), 'min-w-[44px] px-[14px]', className)}
    >
      <span className="[[data-theme=dark]_&]:hidden">
        <MoonIcon />
      </span>
      <span className="hidden [[data-theme=dark]_&]:block">
        <SunIcon />
      </span>
    </button>
  )
}
