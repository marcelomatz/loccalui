import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { DoDont, TokenTable } from "@/components/site/ds"
import { core } from "@/packages/tokens/dist/tokens"

export const metadata = { title: "Movimento" }

const usage: Record<string, string> = { instant: "Sem transição", fast: "Hover, foco, toggles", base: "Abrir e fechar popovers e menus", slow: "Diálogos, drawers, acordeões", slower: "Transição de página; com moderação" }
const easeUse: Record<string, string> = { standard: "Mudanças de estado na tela", enter: "Elemento entrando (desacelera)", exit: "Elemento saindo (acelera)", emphasized: "Raro: confirmação e destaque" }

export default function MotionPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Movimento" description="Movimento explica mudanças de estado, não decora. Curto, previsível e sempre opcional para quem pediu menos movimento." />
      <DocSection title="Durações" className="pt-0">
        <TokenTable rows={Object.entries(core.motion.duration).map(([k, v]) => [`--loccal-motion-duration-${k}`, v, usage[k]])} />
      </DocSection>
      <DocSection title="Curvas">
        <TokenTable rows={Object.entries(core.motion.easing).map(([k, v]) => [`--loccal-motion-easing-${k}`, `cubic-bezier(${v.join(", ")})`, easeUse[k]])} />
      </DocSection>
      <DocSection title="Movimento reduzido">
        <Prose>
          <p>Com <code>prefers-reduced-motion: reduce</code> as durações colapsam para 0.01ms: o estado final aparece sem animação. Isso vale globalmente em <code>app/globals.css</code> e nos tokens (<code>@loccal/tokens/tokens.css</code>). Animações que carregam informação (progresso, spinner) trocam movimento por outro sinal, como texto de estado.</p>
          <p>Nada pisca mais de 3 vezes por segundo. Nenhuma animação automática dura mais de 5s sem controle de pausa.</p>
        </Prose>
        <DoDont doText="Animar opacidade e transform, com a duração do token adequado." dontText="Animar width/height de painéis grandes ou usar curvas elásticas em controles densos." />
      </DocSection>
    </article>
  )
}
