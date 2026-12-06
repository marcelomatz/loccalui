import { DesktopShowcase } from "@/components/site/desktop-showcase"
import { DocHeader } from "@/components/site/doc-page"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import ChartDemo from "@/components/demos/chart"
import DropzoneDemo from "@/components/demos/dropzone"
import FieldDemo from "@/components/demos/field"
import StatDemo from "@/components/demos/stat"

export const metadata = { title: "Blocos" }

function Block({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="rounded-2xl bg-canvas p-4 shadow-[inset_0_0_0_1px_var(--hairline)] md:p-8">{children}</div>
    </section>
  )
}

export default function BlocksPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-screen-xl flex-col gap-16 px-4 py-12 md:px-6">
        <DocHeader
          eyebrow="Blocos"
          title="Composições prontas para produção"
          description="Telas completas montadas apenas com componentes da lib. Copie, adapte e entregue."
        />
        <Block title="App desktop — Ledger" description="Janela Wails com sidebar, métricas, tabela e barra de status.">
          <DesktopShowcase />
        </Block>
        <Block title="Painel analítico" description="Métricas com variação e gráfico de área tematizado pelo acento.">
          <div className="flex flex-col gap-4">
            <StatDemo />
            <ChartDemo />
          </div>
        </Block>
        <div className="grid gap-16 lg:grid-cols-2">
          <Block title="Formulário de conta" description="Field, Input e Select com validação.">
            <div className="flex justify-center"><FieldDemo /></div>
          </Block>
          <Block title="Upload de arquivos" description="Dropzone com lista de arquivos e progresso.">
            <DropzoneDemo />
          </Block>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
