'use client'

import { useEffect, useRef, useState } from 'react'
import Paper from '@/components/bench/Paper'
import Pill from '@/components/bench/Pill'
import HandNote from '@/components/bench/HandNote'
import DrawnTick from '@/components/bench/DrawnTick'
import { useSeen } from '@/lib/use-seen'
import type { TillCopy } from '@/content/work'
import styles from './SalioTill.module.css'

/** Demo numbers, in cents like Salio itself. The item is the one in the
 *  screenshot above the till. */
const PRICE = 45_000
const COST = 30_000
const OPENING_STOCK = 34

const money = (cents: number) =>
  (cents / 100).toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** A number that rolls to its new value. */
function Rolling({ value }: { value: number }) {
  return (
    <span className="relative inline-block overflow-hidden align-bottom tabular-nums">
      <span key={value} className={`inline-block ${styles.roll}`}>
        {value}
      </span>
    </span>
  )
}

/**
 * Salio's one idea, to try: ring up a sale and the receipt, the stock and the
 * accounts all change together. It sells one by itself when it scrolls into
 * view, so nobody has to guess what the button does.
 */
export default function SalioTill({ copy }: { copy: TillCopy }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4)
  const [sold, setSold] = useState(0)
  const [byHand, setByHand] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (!seen || started.current) return
    started.current = true
    setSold((n) => n || 1)
  }, [seen])

  const sell = () => {
    started.current = true
    setByHand(true)
    setSold((n) => (n >= OPENING_STOCK ? 1 : n + 1))
  }

  const stock = OPENING_STOCK - sold
  const sales = money(PRICE * sold)
  const cost = money(COST * sold)
  const total = money((PRICE + COST) * sold)
  const rows: [string, string, string][] = [
    [copy.cash, sales, ''],
    [copy.sales, '', sales],
    [copy.costOfGoods, cost, ''],
    [copy.stockAccount, '', cost],
  ]

  return (
    <div ref={ref} className="min-[860px]:col-span-2">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <p className="max-w-[38ch] text-[19px] leading-[1.5]">{copy.intro}</p>
        <Pill variant="primary" onClick={sell}>
          {copy.button}
        </Pill>
        <HandNote size={26} className="max-sm:hidden">
          {copy.note}
        </HandNote>
      </div>

      <div className="mt-8 grid max-w-[520px] grid-cols-[minmax(0,1fr)_118px] items-start gap-x-5 gap-y-3 min-[760px]:max-w-none min-[760px]:grid-cols-[222px_156px_minmax(0,1fr)] min-[760px]:gap-4 min-[860px]:grid-cols-[230px_170px_minmax(0,1fr)] min-[860px]:gap-6">
        {/* The receipt, out of a slot. */}
        <div>
          <div aria-hidden className="relative z-10 mx-[-4px] h-[12px] min-[760px]:mx-[-8px] rounded-full bg-[#2B333D]" />
          <div className="min-h-[196px] overflow-hidden px-1 pb-4">
            {sold > 0 ? (
              <div key={sold} className={`surface-light bg-paper px-5 pb-7 pt-5 text-[14px] text-paper-ink ${styles.receipt}`}>
                <p className="font-bold">{copy.shop}</p>
                <p className="mt-0.5 text-fg-muted">
                  {copy.saleNumber} {String(sold).padStart(4, '0')}
                </p>
                <p className="mt-4 flex justify-between gap-2">
                  <span>{copy.item}</span>
                  <span className="tabular-nums">{money(PRICE)}</span>
                </p>
                <p className="mt-2 flex justify-between gap-2 border-t border-dashed border-fg/40 pt-2 font-bold">
                  <span>{copy.total}</span>
                  <span className="tabular-nums">KES {money(PRICE)}</span>
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <Paper tilt={-1.5} className="px-4 py-4 min-[760px]:px-5 min-[760px]:py-5">
          <p className="text-[14px] text-fg-muted">{copy.item}</p>
          <p className="mt-2 text-[44px] font-bold leading-none">
            <Rolling value={stock} />
          </p>
          <p className="mt-1 text-[14px]">{copy.left}</p>
        </Paper>

        <Paper tilt={0.8} className="col-span-2 px-5 py-5 min-[760px]:col-span-1">
          <table className="w-full text-[14px]">
            <caption className="mb-2 text-left text-[14px] text-fg-muted">{copy.books}</caption>
            <thead>
              <tr className="border-b border-fg/30 text-right">
                <th className="py-1 text-left font-medium">{copy.account}</th>
                <th className="py-1 font-medium">{copy.debit}</th>
                <th className="py-1 font-medium">{copy.credit}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([account, debit, credit], i) => (
                <tr key={account} className="text-right tabular-nums">
                  <td className="py-[3px] text-left">{account}</td>
                  {[debit, credit].map((amount, side) => (
                    <td key={side} className="py-[3px] pl-3">
                      <span key={sold} className={styles.post} style={{ animationDelay: `${250 + i * 90}ms` }}>
                        {amount}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-fg/30 text-right font-bold tabular-nums">
                <td className="py-1.5 text-left">
                  <span className="inline-flex items-center gap-1.5 text-ok">
                    <DrawnTick key={sold} size={16} delay={650} />
                    {copy.balanced}
                  </span>
                </td>
                <td className="py-1.5 pl-3">{total}</td>
                <td className="py-1.5 pl-3">{total}</td>
              </tr>
            </tfoot>
          </table>
        </Paper>
      </div>

      <p className="mt-4 text-[14px] text-fg-muted">{copy.demo}</p>
      {/* Only after a real press: the first sale runs by itself. */}
      <p aria-live="polite" className="sr-only">
        {byHand ? copy.announce.replace('{left}', String(stock)).replace('{total}', total) : ''}
      </p>
    </div>
  )
}
