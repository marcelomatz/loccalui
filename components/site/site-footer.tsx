import Link from "next/link"
import { SiteFooter as SiteFooterBlock } from "@/components/blocks/site-footer"
import { Logo } from "@/components/site/logo"

const columns = [
  { title: "Biblioteca", links: [{ label: "Documentação", href: "/docs" }, { label: "Componentes", href: "/docs/components/button" }, { label: "Ícones", href: "/docs/icons" }, { label: "Rolagem", href: "/docs/scrolling" }] },
  { title: "Construir", links: [{ label: "Blocos", href: "/blocks" }, { label: "Modelos", href: "/templates" }, { label: "Tokens e temas", href: "/docs/theming" }] },
  { title: "Plataformas", links: [{ label: "Desktop com Wails", href: "/docs/desktop" }, { label: "Instalação", href: "/docs/installation" }] },
]

/** Rodape do site, montado com o bloco SiteFooter do proprio Loccal UI. */
export function SiteFooter() {
  return (
    <SiteFooterBlock
      size="full"
      className="[&>div]:max-w-screen-2xl"
      brand={<Logo />}
      description="Biblioteca de interface para web e desktop."
      columns={columns}
      legal={<>Loccal UI, licença MIT. <Link href="/docs" className="underline-offset-4 hover:underline">Documentação</Link></>}
    />
  )
}
