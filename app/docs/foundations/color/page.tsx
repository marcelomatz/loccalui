import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { BrandSwatches } from "@/components/site/theme-controls"
import { Callout, Swatch, TokenTable } from "@/components/site/ds"
import { themes } from "@/packages/tokens/dist/tokens"
import contrast from "@/packages/tokens/dist/contrast.json"

export const metadata = { title: "Cor" }

const groups: { title: string; note: string; tokens: string[] }[] = [
  { title: "Superfícies", note: "Da mais funda para a mais elevada.", tokens: ["canvas", "background", "card", "popover", "muted", "secondary", "accent", "sidebar"] },
  { title: "Texto", note: "Sempre em par com a superfície correspondente.", tokens: ["foreground", "muted-foreground", "primary", "primary-foreground", "brand-foreground"] },
  { title: "Marca e foco", note: "brand é o acento; ring herda dele.", tokens: ["brand", "ring"] },
  { title: "Estado", note: "Cor nunca é o único sinal: acompanhe de ícone e texto.", tokens: ["success", "warning", "destructive"] },
  { title: "Bordas", note: "Hairlines decorativos; interativos não dependem só deles.", tokens: ["border", "input", "hairline", "highlight"] },
]

const pairs = ["foreground/background", "muted-foreground/background", "brand-foreground/brand", "destructive/background", "success/background", "warning/background", "ring/background", "input/background"]
const cols = ["light", "dark", "hc-light", "hc-dark"]
const cell = (pair: string, theme: string) => {
  const [fg, bg] = pair.split("/")
  const r = contrast.find((x) => x.theme === theme && x.fg === fg && x.bg === bg)
  return r ? `${r.ratio.toFixed(1)}${r.pass ? "" : " *"}` : "-"
}

export default function ColorPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Fundamentos" title="Cor" description="Neutros frios em OKLCH, um único acento e cores de estado. A paleta é semântica: componentes pedem papéis (background, muted-foreground), nunca valores." />
      <DocSection title="Acento" className="pt-0">
        <Prose><p>Escolha um acento e a página inteira se ajusta. Cada acento define <code>--brand</code> e <code>--brand-foreground</code> para o tema claro e o escuro.</p></Prose>
        <BrandSwatches />
      </DocSection>
      {groups.map((g) => (
        <DocSection key={g.title} title={g.title}>
          <Prose><p>{g.note}</p></Prose>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {g.tokens.map((t) => (
              <Swatch key={t} token={t} label={`--${t}`} />
            ))}
          </div>
        </DocSection>
      ))}
      <DocSection title="Escalas">
        <Prose><p>Os neutros seguem a escala de luminosidade OKLCH (matiz 260, croma abaixo de 0,013). Passos de superfície mudam cerca de 0,02 de L entre níveis adjacentes, o suficiente para ler sem sombra pesada.</p></Prose>
        <TokenTable
          head={["Papel", "Claro (L)", "Escuro (L)"]}
          rows={["canvas", "background", "card", "popover", "secondary", "accent"].map((t) => [`--${t}`, themes.light[t as keyof typeof themes.light], themes.dark[t as keyof typeof themes.dark]])}
        />
      </DocSection>
      <DocSection title="Contraste (WCAG 2.2)">
        <Prose>
          <p>Texto: AA 4,5:1 (alto contraste: AAA 7:1). Componentes de interface e foco: 3:1. A tabela é gerada do mesmo conjunto de tokens e verificada em <code>npm test</code>; um par novo abaixo do mínimo, sem exceção documentada, quebra o teste.</p>
        </Prose>
        <TokenTable head={["Par", ...cols]} rows={pairs.map((p) => [p, ...cols.map((c) => cell(p, c))])} />
        <Callout title="Lacunas conhecidas no tema claro" tone="warn">
          Texto em <code>success</code> e <code>warning</code>, a borda de <code>input</code> e <code>brand-foreground</code> sobre o âmbar claro ficam abaixo do mínimo (marcados com *). O tema de alto contraste cumpre todos os pares. As correções que alteram valores existentes estão planejadas para a 0.3.0, com aviso no CHANGELOG. Detalhes e plano em <code>packages/tokens/dist/CONTRAST.md</code>.
        </Callout>
      </DocSection>
      <DocSection title="Temas e modos">
        <TokenTable
          head={["Seletor", "Efeito"]}
          rows={[
            [".dark", "Tema escuro (Obsidian). Padrão do site."],
            ["[data-brand='cobalt|sage|oxblood|graphite']", "Acento alternativo; combina com claro e escuro."],
            ["[data-contrast='high']", "Alto contraste, claro ou escuro, em cima do tema ativo."],
            ["@media (prefers-contrast: more)", "Ativa alto contraste automaticamente, salvo [data-contrast='normal']."],
          ]}
        />
        <Prose><p>Marca própria: sobrescreva apenas <code>--brand</code>, <code>--brand-foreground</code> e, se necessário, <code>--ring</code> num seletor seu. Valide o par com <code>npm run tokens:build</code> antes de publicar.</p></Prose>
      </DocSection>
    </article>
  )
}
