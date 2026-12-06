import { uiVersion } from "@/lib/site-stats"
import { SiteHeader as SiteHeaderBlock } from "@/components/blocks/site-header"
import { CommandSearch } from "@/components/site/command-search"
import { Logo } from "@/components/site/logo"
import { MobileNav } from "@/components/site/mobile-nav"
import { BrandPicker, ThemeToggle } from "@/components/site/theme-controls"
import { Badge } from "@/components/ui/badge"

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/components/button", label: "Componentes" },
  { href: "/blocks", label: "Blocos" },
  { href: "/templates", label: "Modelos" },
  { href: "/docs/desktop", label: "Desktop" },
]

/** Cabecalho do site, montado com o bloco SiteHeader do proprio Loccal UI. */
export function SiteHeader() {
  return (
    <SiteHeaderBlock
      size="full"
      className="[&>div]:max-w-screen-2xl"
      leading={<MobileNav />}
      brand={<Logo />}
      meta={<Badge variant="outline" className="hidden font-mono lg:inline-flex">v{uiVersion}</Badge>}
      links={links}
      labels={{ navigation: "Principal" }}
      actions={
        <>
          <div className="hidden sm:block">
            <CommandSearch />
          </div>
          <BrandPicker />
          <ThemeToggle />
        </>
      }
    />
  )
}
