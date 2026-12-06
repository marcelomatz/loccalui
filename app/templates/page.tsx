import type { Metadata } from "next"
import Link from "next/link"
import { DocHeader } from "@/components/site/doc-page"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TemplateThumb } from "@/components/site/template-frame"
import { Badge } from "@/components/ui/badge"
import { MonitorIcon } from "@/components/ui/icons"
import { templateGroups, templates } from "@/lib/templates"

export const metadata: Metadata = {
  title: "Modelos",
  description: "Modelos prontos de websites, apps cloud e apps desktop, montados só com componentes do Loccal UI. Copie o código e use.",
}

export default function TemplatesPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full min-w-0 max-w-screen-xl flex-col gap-14 px-4 py-12 md:px-6">
        <DocHeader eyebrow="Modelos" title="Comece por um modelo pronto" description={`${templates.length} modelos completos, com pré-visualização ao vivo e código para copiar e colar. Cada um usa apenas componentes do Loccal UI.`} />
        {templateGroups.map((g) => (
          <section key={g.id} aria-labelledby={`g-${g.id}`} className="flex flex-col gap-5">
            <div>
              <h2 id={`g-${g.id}`} className="text-xl font-semibold tracking-tight">{g.title}</h2>
              <p className="text-sm text-muted-foreground">{g.description}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {templates.filter((t) => t.group === g.id).map((t) => (
                <li key={t.slug} className="min-w-0">
                  <Link href={`/templates/${t.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-surface transition-shadow hover:shadow-floating focus-visible:ring-2 focus-visible:ring-ring">
                    <div className="border-b"><TemplateThumb slug={t.slug} name={t.name} /></div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-medium group-hover:text-brand">{t.name}</h3>
                        {!t.mobile ? <Badge variant="outline"><MonitorIcon />Desktop</Badge> : null}
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  )
}
