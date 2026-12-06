import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { Callout, TokenTable } from "@/components/site/ds"
import { auditedSlugs, checklistItems, checklistOf } from "@/lib/component-status"
import { getEntry } from "@/lib/registry"

export const metadata = { title: "Acessibilidade" }

const mark = { pass: "Sim", gap: "Lacuna", na: "n/a" } as const

export default function AccessibilityPage() {
  const slugs = auditedSlugs().filter((s) => getEntry(s))
  const gapsA11y = slugs.filter((s) => checklistOf(s).a11y === "gap")
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Acessibilidade" description="Meta: WCAG 2.2 nível AA em todos os componentes e AAA no tema de alto contraste. Acessibilidade é critério de aceite, não revisão final." />
      <DocSection title="Guia" className="pt-0">
        <Prose>
          <p><strong>Teclado.</strong> Tudo operável sem mouse; ordem de foco segue a ordem visual; sem armadilhas. <code>Tab</code> entra e sai; setas navegam dentro de grupos (tabs, menus, radio, árvore); <code>Enter</code>/<code>Espaço</code> ativam; <code>Esc</code> fecha OmniCommand, modais, menus e drawers e devolve o foco a quem abriu.</p>
          <p><strong>Foco visível.</strong> Padrão único: anel de 3px com <code>--ring</code> a 50% mais borda <code>--ring</code>, via <code>:focus-visible</code>. O anel tem 3:1 contra a superfície em todos os temas (verificado em teste). Nunca remova o outline sem substituto.</p>
          <p><strong>Leitores de tela.</strong> Semântica nativa primeiro, ARIA só para o que o HTML não expressa. Todo controle tem nome acessível; ícone sozinho leva <code>aria-label</code>; erros ligam ao campo via <code>aria-describedby</code> e <code>aria-invalid</code>; atualizações dinâmicas usam regiões <code>aria-live</code> (<code>polite</code> para status, <code>assertive</code> só para erro bloqueante).</p>
          <p><strong>Movimento.</strong> <code>prefers-reduced-motion</code> desliga animações. <strong>Contraste.</strong> Ver <a className="underline underline-offset-2" href="/docs/foundations/color">Cor</a>. <strong>Alvo.</strong> Mínimo de 24px (WCAG 2.5.8); na web preferir 32px ou mais.</p>
          <p><strong>Idioma.</strong> <code>lang</code> acompanha o idioma ativo (pt-BR, en-US, es-ES); textos de <code>aria-label</code> também vêm de <code>labels</code>.</p>
        </Prose>
      </DocSection>
      <DocSection title="Mapa de teclado dos padrões">
        <TokenTable
          head={["Padrão", "Teclas", "Papel"]}
          rows={[
            ["Tabs", "Setas, Home, End", "tablist/tab/tabpanel"],
            ["Menu / menubar", "Setas, Enter, Esc, letra", "menu/menuitem"],
            ["Dialog / Sheet", "Tab preso, Esc", "dialog + aria-modal"],
            ["Radio group / Locale switch", "Setas, Espaço", "radiogroup/radio"],
            ["Tree view / File tree", "Setas, Enter, * e tipo-ahead", "tree/treeitem"],
            ["Command palette", "Ctrl+K, setas, Enter, Esc", "combobox + listbox"],
            ["Number field", "Setas, Shift, Home, End", "spinbutton"],
          ]}
        />
      </DocSection>
      <DocSection title="Testes automatizados">
        <Prose>
          <p>Rodam em <code>npm test</code>: contraste dos tokens por tema (AA, AAA no alto contraste, foco 3:1), e verificações estáticas do código dos componentes (outline sem substituto de foco, <code>img</code> sem <code>alt</code>, <code>tabIndex</code> positivo, <code>onClick</code> em <code>div</code> sem <code>role</code>, emojis, movimento reduzido e <code>:focus-visible</code> globais). Ficam em <code>lib/a11y.test.ts</code> e <code>packages/tokens/test</code>.</p>
          <p>Ainda não cobrem interação real (ordem de foco, teclado, ARIA computada). Isso exige navegador; o plano é um conjunto Playwright com axe em CI, adiado até haver ambiente de navegador no pipeline. Enquanto isso, a verificação manual abaixo é obrigatória para componentes novos.</p>
        </Prose>
        <Callout title="Checklist manual por componente novo">
          Navegar só com teclado; ampliar para 200%; ativar alto contraste; ativar movimento reduzido; ouvir com um leitor de tela (NVDA no Windows, Orca no Linux); testar nos três idiomas.
        </Callout>
      </DocSection>
      <DocSection title="Checklist por componente">
        <Prose><p>Fatos extraídos do código por <code>npm run audit:components</code>. {gapsA11y.length > 0 ? `${gapsA11y.length} componentes não usam primitivas acessíveis, ARIA ou roles explícitos: ${gapsA11y.join(", ")} (revisar: pode ser correto quando o elemento nativo basta).` : "Todos usam primitivas acessíveis."}</p></Prose>
        <div className="overflow-x-auto rounded-xl bg-card shadow-surface">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th scope="col" className="px-3 py-2 font-medium">Componente</th>
                {checklistItems.map((i) => <th key={i.key} scope="col" className="px-3 py-2 font-medium">{i.title}</th>)}
              </tr>
            </thead>
            <tbody>
              {slugs.map((s) => {
                const c = checklistOf(s)
                return (
                  <tr key={s} className="border-b last:border-0">
                    <th scope="row" className="px-3 py-1.5 text-left font-medium">{getEntry(s)?.name}</th>
                    {checklistItems.map((i) => <td key={i.key} className={c[i.key] === "gap" ? "px-3 py-1.5 font-medium text-foreground underline decoration-warning decoration-2 underline-offset-4" : "px-3 py-1.5 text-muted-foreground"}>{mark[c[i.key]]}</td>)}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </DocSection>
    </article>
  )
}
