import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-md focus-visible:outline-2">
      <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-foreground px-1.5 text-background shadow-surface">
        <svg viewBox="6 16 50 32" className="h-3 w-auto" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 18V44H21" />
            <path d="M29 18V36a7 7 0 0 0 14 0V18" />
            <path d="M52 18V44" />
          </g>
        </svg>
      </span>
      <span className="text-sm font-semibold tracking-tight">
        loccal <span className="text-muted-foreground">ui</span>
      </span>
    </Link>
  )
}
