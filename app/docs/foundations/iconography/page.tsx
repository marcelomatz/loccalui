import Link from "next/link"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { DoDont, TokenTable } from "@/components/site/ds"

export const metadata = { title: "Iconografia" }

export default function IconographyPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Iconografia" description="Ícones próprios do Loccal UI: traço de 1.75px, grade de 24px, cantos arredondados. Nunca emojis." />
      <DocSection title="Uso" className="pt-0">
        <Prose>
          <p>Em React use os componentes de <code>@loccal/ui/icons</code>; em código vanilla e apps Go, <code>loccalIcon('nome', tamanho)</code>. A galeria completa e a busca estão em <Link className="underline underline-offset-2" href="/docs/icons">Ícones</Link>.</p>
        </Prose>
        <TokenTable
          head={["Tamanho", "Onde", "Densidade"]}
          rows={[
            ["12px", "Dentro de botões xs, badges", "Compacta"],
            ["14px", "Botões sm, itens de menu, StatusBar", "Compacta"],
            ["16px", "Padrão: botões, inputs, listas", "Ambas"],
            ["20px", "Navegação, cabeçalhos", "Confortável"],
            ["24px", "Estados vazios, ilustrações", "Confortável"],
          ]}
        />
      </DocSection>
      <DocSection title="Regras">
        <Prose>
          <p>Ícone sozinho precisa de nome acessível (<code>aria-label</code> ou tooltip); ícone com rótulo é decorativo (<code>aria-hidden</code>). Cor herda <code>currentColor</code>; significado nunca depende só da cor do ícone. Alvo clicável mínimo de 24px, mesmo que o glifo seja de 12px.</p>
        </Prose>
        <DoDont doText="Combinar ícone e texto em ações novas ou raras." dontText="Usar emoji Unicode ou ícones de bibliotecas externas na interface." />
      </DocSection>
    </article>
  )
}
