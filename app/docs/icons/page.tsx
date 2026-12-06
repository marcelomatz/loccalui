import { CodeBlock } from "@/components/site/code-block"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { IconGallery } from "@/components/site/icon-gallery"
import { iconNames } from "@/lib/icon-data"

export const metadata = { title: "Ícones", description: "Biblioteca de ícones própria do Loccal UI." }

export default function IconsPage() {
  return (
    <article className="max-w-6xl">
      <DocHeader
        eyebrow="Fundamentos"
        title="Ícones"
        description={`${iconNames.length} ícones próprios em SVG 24×24, traço de 1,75 e currentColor, desenhados para web e desktop. Sem dependência de lib externa.`}
      />
      <IconGallery />

      <DocSection title="Uso">
        <Prose>
          <p>
            Em código de produção prefira os <strong>componentes nomeados</strong> (tree-shakeable). Para nomes dinâmicos use <code>LoccalIcon</code> ou <code>loccalIcon(nome, tamanho)</code>.
          </p>
        </Prose>
        <CodeBlock
          title="exemplos.tsx"
          code={`import { TerminalIcon, GitBranchIcon } from "@/components/ui/icons"
import { LoccalIcon, loccalIcon } from "@/components/ui/icon"

<TerminalIcon className="size-4" />          // dimensionado via Tailwind
<GitBranchIcon size={16} strokeWidth={2} />   // ou por props
<LoccalIcon name="shield-check" size={14} />    // por nome
{loccalIcon("history", 16)}                     // forma funcional`}
        />
      </DocSection>
    </article>
  )
}
