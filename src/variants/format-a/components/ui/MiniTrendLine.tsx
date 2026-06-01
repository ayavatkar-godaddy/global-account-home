export function MiniTrendLine() {
  return (
    <svg
      viewBox="0 0 80 24"
      className="h-6 w-20 shrink-0"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-gd-teal"
        points="0,18 12,14 24,16 36,10 48,12 60,6 72,8 80,4"
      />
    </svg>
  )
}
