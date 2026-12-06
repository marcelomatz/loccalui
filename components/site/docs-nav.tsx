"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { docsSections, type NavSection } from "@/lib/docs-structure"
import { cn } from "@/lib/utils"

const isActive = (pathname: string, href: string) => pathname === href

export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  const linkClass = (active: boolean) =>
    cn(
      "flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors",
      active ? "bg-accent font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
    )

  const sectionActive = (s: NavSection) => s.groups.some((g) => g.items.some((i) => isActive(pathname, i.href)))

  return (
    <nav aria-label="Documentação" className="flex flex-col gap-1 pb-10">
      {docsSections.map((section) => {
        const active = sectionActive(section)
        const single = section.groups.length === 1
        return (
          <details key={`${section.id}-${active}`} open={active || section.id === "intro"} className="group/section">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium tracking-wide text-foreground outline-none select-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
              {section.title}
              <span aria-hidden className="text-muted-foreground transition-transform group-open/section:rotate-90">›</span>
            </summary>
            <div className="flex flex-col gap-0.5 pb-2">
              {section.groups.map((group) => (
                <div key={group.title} className="flex flex-col gap-0.5">
                  {!single && <h4 className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-muted-foreground">{group.title}</h4>}
                  {group.items.map((item) => (
                    <Link key={item.href} href={item.href} onClick={onNavigate} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={linkClass(isActive(pathname, item.href))}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </details>
        )
      })}
    </nav>
  )
}
