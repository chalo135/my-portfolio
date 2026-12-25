/** A tick that draws itself. Give it a new `key` to draw it again. */
export default function DrawnTick({ size = 18, delay = 0 }: { size?: number; delay?: number }) {
  return (
    <svg
      aria-hidden
      focusable={false}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13l5 5L20 6" pathLength={1} className="draw-in" style={{ animationDelay: `${delay}ms` }} />
    </svg>
  )
}
