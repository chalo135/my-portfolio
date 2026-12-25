import Paper from '@/components/bench/Paper'
import { Paperclip } from '@/components/bench/drawings'
import { daxLine, firstClient, monthsSince, type AboutCopy, type FactKey } from '@/content/about'
import MonthsValue from './MonthsValue'

/** Server component. A notebook page of facts, with the DAX behind the last. */
export default function AboutNotebook({
  title,
  updated,
  labels,
  values,
  buildDate,
}: {
  title: string
  /** Already formatted, e.g. "Updated November 2026". */
  updated: string
  labels: AboutCopy['labels']
  values: AboutCopy['values']
  buildDate: Date
}) {
  return (
    <Paper
      as="section"
      tilt={1}
      aria-labelledby="about-data-title"
      className="mt-1 px-[18px] pb-[22px] pt-[26px] sm:px-[30px]"
    >
      {/* The margin line. */}
      <span aria-hidden className="absolute bottom-0 left-[36px] top-0 w-[2px] bg-[#6E9CC4]/60 sm:left-[48px]" />
      <Paperclip width={26} height={62} className="absolute -top-[22px] right-[28px] z-10" />

      <div className="relative flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pl-[44px] sm:pl-[64px]">
        <h2 id="about-data-title" className="font-hand text-[36px] font-bold leading-tight text-accent">
          {title}
        </h2>
        <p className="text-[12px] text-fg-muted">{updated}</p>
      </div>

      <dl className="relative mt-2">
        {(Object.keys(labels) as FactKey[]).map((key) => (
          <div
            key={key}
            className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-fg/[0.18] pb-1.5 pl-[44px] pt-2.5 sm:pl-[64px]"
          >
            <dt className="text-[14px] text-fg-muted">{labels[key]}</dt>
            <dd className="ml-auto text-right font-hand text-[32px] font-bold leading-[1.1] text-paper-ink">
              {key === 'monthsIn' ? (
                <MonthsValue from={firstClient} initial={monthsSince(firstClient, buildDate)} />
              ) : (
                values[key]
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p
        tabIndex={0}
        className="relative ml-[44px] mt-3.5 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-fg-muted sm:ml-[64px]"
      >
        {daxLine}
      </p>
    </Paper>
  )
}
