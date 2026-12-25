'use client'

import { useEffect, useState } from 'react'
import { monthsSince } from '@/content/about'

/**
 * Whole months since `from`. The server renders the count for the build date;
 * after mount it is worked out again for today, so a stale build still reads
 * right and hydration matches.
 */
export default function MonthsValue({ from, initial }: { from: string; initial: number }) {
  const [months, setMonths] = useState(initial)
  useEffect(() => setMonths(monthsSince(from, new Date())), [from])
  return <>{months}</>
}
