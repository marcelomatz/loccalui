"use client"

import * as React from "react"
import { CodeEditor } from "@/components/ui/code-editor"
import { FileTypeIcon } from "@/components/ui/file-type-icon"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const samples = {
  "main.go": `package main

import "fmt"

// Soma devolve a soma dos valores.
func Soma(xs ...int) int {
	total := 0
	for _, x := range xs {
		total += x
	}
	return total
}

func main() {
	fmt.Println("total:", Soma(1, 2, 3))
}
`,
  "app.tsx": `import { Button } from "@loccal/ui/button"

export function Salvar({ onSave }: { onSave: () => void }) {
  return (
    <Button size="lg" onClick={onSave}>
      Salvar alterações
    </Button>
  )
}
`,
  "index.html": `<!doctype html>
<html lang="pt-BR">
  <body class="app">
    <h1 id="titulo">Olá, Loccal</h1>
    <script>
      document.getElementById("titulo").textContent += "!"
    </script>
  </body>
</html>
`,
  "lib.rs": `use std::collections::HashMap;

/// Conta quantas vezes cada palavra aparece.
fn contar(texto: &str) -> HashMap<&str, usize> {
    let mut mapa = HashMap::new();
    for palavra in texto.split_whitespace() {
        *mapa.entry(palavra).or_insert(0) += 1;
    }
    mapa
}
`,
} as const
type Name = keyof typeof samples

/** Editor de codigo real do Loccal UI: digite, use Tab e Enter, troque a linguagem. Nada e enviado a lugar nenhum. */
export function EditorShowcase() {
  const [name, setName] = React.useState<Name>("main.go")
  const [texts, setTexts] = React.useState<Record<string, string>>({ ...samples })
  const [saved, setSaved] = React.useState(false)
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-card shadow-floating">
      <div className="flex h-10 items-center gap-3 border-b px-3">
        <FileTypeIcon name={name} className="size-4" />
        <span className="text-sm font-medium">{name}</span>
        <span aria-live="polite" className="text-xs text-muted-foreground">{saved ? "Ctrl+S recebido (nada é gravado nesta página)" : ""}</span>
        <ToggleGroup aria-label="Arquivo de exemplo" value={[name]} onValueChange={(v) => v[0] && setName(v[0] as Name)} size="sm" className="ml-auto">
          {(Object.keys(samples) as Name[]).map((n) => (
            <ToggleGroupItem key={n} value={n}>{n.split(".").pop()}</ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="h-80">
        <CodeEditor
          key={name}
          fileName={name}
          value={texts[name]}
          onValueChange={(v) => setTexts((t) => ({ ...t, [name]: v }))}
          onSave={() => {
            setSaved(true)
            setTimeout(() => setSaved(false), 2500)
          }}
          autoFocus={false}
          aria-label={`Editor de ${name}`}
        />
      </div>
    </div>
  )
}
