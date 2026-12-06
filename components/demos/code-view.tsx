"use client"

import { CodeView } from "@/components/ui/code-view"

const code = `package main

import "fmt"

// Saudacao monta a mensagem exibida.
func Saudacao(nome string) string {
	return fmt.Sprintf("Olá, %s!", nome)
}

func main() {
	fmt.Println(Saudacao("Loccal"))
}
`

export default function CodeViewDemo() {
  return (
    <div className="h-56 w-full overflow-hidden rounded-lg border">
      <CodeView code={code} fileName="main.go" scrollToLine={6} aria-label="main.go" />
    </div>
  )
}
