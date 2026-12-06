import Link from "next/link"
import { CodeBlock } from "@/components/site/code-block"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { registry } from "@/lib/registry"

export const metadata = { title: "Desktop com Wails" }

export default function DesktopPage() {
  const desktop = registry.filter((e) => e.desktop)
  return (
    <article className="max-w-4xl">
      <DocHeader
        eyebrow="Guias"
        title="Desktop com Go + Wails"
        description="Os mesmos componentes da web rodam dentro do WebView do Wails. Alguns foram desenhados especificamente para parecer nativos."
      />
      <DocSection title="1. Janela sem moldura" className="pt-0">
        <CodeBlock
          lang="go"
          title="main.go"
          code={`err := wails.Run(&options.App{
    Title:     "Loccal Notes",
    Width:     1280,
    Height:    800,
    Frameless: true,
    BackgroundColour: &options.RGBA{R: 18, G: 19, B: 21, A: 1},
    Mac: &mac.Options{
        TitleBar: mac.TitleBarHiddenInset(),
        WebviewIsTransparent: true,
    },
    Bind: []interface{}{app},
})`}
        />
      </DocSection>
      <DocSection title="2. Title bar arrastável">
        <Prose>
          <p>
            <code>TitleBar</code> aplica o utilitário <code>wails-drag</code> (<code>--wails-draggable: drag</code>). Botões
            dentro dela recebem <code>wails-no-drag</code> automaticamente.
          </p>
        </Prose>
        <CodeBlock
          title="frontend/src/App.tsx"
          code={`import { Window } from "@wailsio/runtime"
import { TitleBar, WindowBody, WindowFrame } from "@/components/ui/window-frame"

export function App() {
  return (
    <WindowFrame platform="mac" className="h-screen rounded-none">
      <TitleBar
        title="Loccal Notes"
        onClose={() => Window.Close()}
        onMinimize={() => Window.Minimise()}
        onMaximize={() => Window.ToggleMaximise()}
      />
      <WindowBody>{/* ... */}</WindowBody>
    </WindowFrame>
  )
}`}
        />
      </DocSection>
      <DocSection title="Componentes pensados para desktop">
        <div className="grid gap-3 sm:grid-cols-2">
          {desktop.map((e) => (
            <Link key={e.slug} href={`/docs/components/${e.slug}`} className="flex flex-col gap-1 rounded-xl bg-card p-4 shadow-surface transition-colors hover:bg-accent/50">
              <span className="text-sm font-medium">{e.name}</span>
              <span className="text-xs leading-relaxed text-muted-foreground">{e.description}</span>
            </Link>
          ))}
        </div>
      </DocSection>
    </article>
  )
}
