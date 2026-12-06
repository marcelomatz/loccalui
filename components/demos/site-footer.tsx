"use client"

import { SiteFooter } from "@/components/blocks/site-footer"

export default function SiteFooterDemo() {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg shadow-surface">
      <SiteFooter
        brand={<span className="text-sm font-semibold tracking-tight">Acme</span>}
        description="Ferramentas para equipes que entregam."
        columns={[
          { title: "Produto", links: [{ label: "Recursos", href: "#" }, { label: "Preços", href: "#" }] },
          { title: "Empresa", links: [{ label: "Sobre", href: "#" }, { label: "Contato", href: "#" }] },
          { title: "Legal", links: [{ label: "Privacidade", href: "#" }, { label: "Termos", href: "#" }] },
        ]}
        legal="Acme. Todos os direitos reservados."
      />
    </div>
  )
}
