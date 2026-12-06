import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { DoDont } from "@/components/site/ds"

export const metadata = { title: "Princípios" }

const principles = [
  { n: "1", t: "Densidade com respiro", b: "Interfaces de ferramenta precisam mostrar muito sem sufocar. Usamos alvos de 24 a 32px no desktop, números tabulares e hairlines em vez de caixas pesadas." },
  { n: "2", t: "Teclado primeiro", b: "Toda ação alcançável pelo mouse é alcançável pelo teclado, com foco sempre visível. ESC fecha OmniCommand, modais e drawers." },
  { n: "3", t: "Honestidade visual", b: "Sem placeholders que simulam dados. Estados vazios, carregando e de erro são desenhados, não escondidos. Telemetria exibida é real." },
  { n: "4", t: "Um acento, neutros frios", b: "A identidade vive em --brand. Cor comunica estado e hierarquia, nunca decoração. Nada depende só de cor." },
  { n: "5", t: "Três idiomas desde o início", b: "pt-BR, en-US e es-ES são requisito, não tradução posterior. Layout resiste a textos 30% mais longos." },
  { n: "6", t: "Evolução aditiva", b: "Quem consome o pacote nunca deve ser quebrado por uma minor. Nomes e valores públicos mudam só com depreciação e aviso." },
  { n: "7", t: "Nativo no desktop", b: "Janela sem moldura nativa, TitleBar arrastável, menus de contexto e atalhos como no sistema. Web e desktop compartilham os mesmos tokens." },
]

export default function PrinciplesPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Princípios" description="Sete decisões que resolvem a maioria das dúvidas de design antes de elas virarem discussão." />
      <ol className="grid gap-px overflow-hidden rounded-xl bg-border shadow-surface sm:grid-cols-2">
        {principles.map((p) => (
          <li key={p.n} className="flex flex-col gap-2 bg-card p-5">
            <span className="font-mono text-xs tabular-nums text-brand">{p.n}</span>
            <h3 className="text-sm font-medium">{p.t}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.b}</p>
          </li>
        ))}
      </ol>
      <DocSection title="Como usar os princípios">
        <Prose><p>Quando duas boas opções competem, a que cumprir mais princípios vence. Se um princípio conflita com um requisito de produto, registre a exceção no PR do componente e na página de <a className="underline underline-offset-2" href="/docs/governance">governança</a>.</p></Prose>
        <DoDont doText="Mostrar o estado vazio com uma ação clara e o atalho correspondente." dontText="Mostrar um gráfico decorativo com dados de exemplo em produção." />
      </DocSection>
    </article>
  )
}
