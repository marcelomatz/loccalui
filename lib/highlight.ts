import "server-only"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { codeToHtml } from "shiki"

export async function highlight(code: string, lang: string = "tsx") {
  const options = { themes: { light: "github-light", dark: "vesper" }, defaultColor: false } as const
  try {
    return await codeToHtml(code, { lang, ...options })
  } catch {
    // linguagem desconhecida (ex.: diagramas ASCII em Markdown): mostra como texto
    return codeToHtml(code, { lang: "text", ...options })
  }
}

export async function readSource(relativePath: string) {
  const file = await readFile(path.join(process.cwd(), relativePath), "utf8")
  return file.replace(/^"use client"\n\n/, "")
}
