import { CodeBlock } from "@/components/site/code-block"
import Link from "next/link"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { frameworks } from "@/lib/frameworks"

export const metadata = { title: "Instalação" }

export default function InstallationPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Começar"
        title="Instalação"
        description="Instale o pacote @loccal/ui e importe os componentes e tokens do Loccal UI no seu projeto."
      />
      <DocSection title="1. Instale o pacote" className="pt-0">
        <CodeBlock lang="bash" code="npm install @loccal/ui" />
        <Prose><p>O pacote inclui os tokens dos temas Obsidian e Alabaster, as fontes Geist e os utilitários <code>tabular</code>, <code>wails-drag</code> e <code>wails-no-drag</code>.</p></Prose>
      </DocSection>
      <DocSection title="2. Importe componentes">
        <CodeBlock lang="bash" code={`import { Button } from "@loccal/ui/button"
import { WindowFrame } from "@loccal/ui/window-frame"`} />
      </DocSection>
      <DocSection title="3. Configure o provedor de tema">
        <CodeBlock
          title="app/layout.tsx"
          code={`import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}`}
        />
      </DocSection>
      <DocSection title="4. Outros frameworks">
        <Prose>
          <p>
            O caminho acima é o do React com Tailwind 4. Para HTML puro, CSS puro, Vue, Svelte e Angular use a camada vanilla; para Next, veja o App Router.
            Cada página traz instalação, configuração e exemplos testados:{" "}
            {frameworks.map((f, i) => (
              <span key={f.id}>
                {i > 0 && ", "}
                <Link href={`/docs/frameworks/${f.id}`}>{f.title}</Link>
              </span>
            ))}
            . A <Link href="/docs/frameworks/matrix">matriz de suporte</Link> mostra o que existe em cada alvo.
          </p>
        </Prose>
      </DocSection>
    </article>
  )
}
