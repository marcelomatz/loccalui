import type { Metadata } from "next"
import { CodeBlock } from "@/components/site/code-block"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import ScrollableDemo from "@/components/demos/scrollable"

export const metadata: Metadata = {
  title: "Rolagem",
  description: "Cinco modelos de barra de rolagem: fina, desktop, oculta, com sombras de borda e com trilho.",
}

const usage = `import { Scrollable } from "@/components/blocks/scrollable"

<Scrollable variant="thin" label="Lista de arquivos" className="h-64">
  ...
</Scrollable>

<Scrollable variant="shadow" axis="x" label="Colunas do quadro">
  ...
</Scrollable>`

const css = `<div className="overflow-y-auto scrollbar-thin">...</div>
<div className="overflow-auto scrollbar-desktop">...</div>
<div className="overflow-x-auto no-scrollbar">...</div>
<div className="overflow-y-auto scrollbar-thin scroll-shadow-y [--scroll-bg:var(--card)]">...</div>
<div className="overflow-auto scrollbar-track">...</div>`

export default function ScrollingPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Modelos de rolagem" description="Barras de rolagem consistentes entre Windows, Linux e navegadores, disponíveis como componente e como utilitários CSS." />
      <ScrollableDemo />
      <DocSection title="Componente Scrollable">
        <Prose>
          <p>A propriedade <code>variant</code> escolhe o modelo e <code>axis</code> a direção (<code>y</code>, <code>x</code> ou <code>both</code>). O <code>label</code> é obrigatório: a região vira alvo de foco por teclado e precisa de nome acessível.</p>
        </Prose>
        <CodeBlock code={usage} />
      </DocSection>
      <DocSection title="Utilitários CSS">
        <Prose>
          <p><code>scrollbar-thin</code> (8px), <code>scrollbar-desktop</code> (12px), <code>no-scrollbar</code>, <code>scroll-shadow-y</code> e <code>scroll-shadow-x</code> (sombras de borda; defina <code>--scroll-bg</code> com a cor do fundo) e <code>scrollbar-track</code> funcionam em qualquer elemento com overflow.</p>
        </Prose>
        <CodeBlock code={css} />
      </DocSection>
      <DocSection title="Quando usar cada um">
        <Prose>
          <p><strong>Fina</strong> para listas e painéis; <strong>desktop</strong> para áreas principais de apps Wails; <strong>oculta</strong> para trilhos de abas e carrosséis com outra indicação visual; <strong>sombras</strong> para conteúdo curto dentro de cartões; <strong>trilho</strong> para código e dados em que a posição importa.</p>
          <p>Rolagem horizontal só deve existir dentro de um componente explícito (tabela, código, quadro). A página nunca deve rolar na horizontal.</p>
        </Prose>
      </DocSection>
    </article>
  )
}
