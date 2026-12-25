import { cn } from '@/lib/utils'
import DrawnTick from './DrawnTick'

/** A small drawn tick, then the status text. */
export default function StatusLine({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn('flex items-start gap-[8px] text-[15px] leading-[1.5] text-fg-muted', className)}>
      <span className="mt-[2px] shrink-0 text-ok">
        <DrawnTick size={18} />
      </span>
      <span>{text}</span>
    </p>
  )
}
