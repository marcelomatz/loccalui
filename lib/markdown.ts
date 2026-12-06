// Conversor minimo de Markdown em blocos (sem dependencias): titulos, paragrafos, listas, tabelas, codigo, citacao e regua.
// Usado pelas paginas /docs/<slug> que servem os arquivos .md do repositorio.
import { markdownDocs } from "./docs-structure.ts"

export type Block =
  | { type: "heading"; level: number; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; text: string }
  | { type: "hr" }

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/`/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const splitRow = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n")
  const out: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const fence = line.match(/^```(\w*)/)
    if (fence) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++])
      i++
      out.push({ type: "code", lang: fence[1] || "text", code: code.join("\n") })
      continue
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/)
    if (h) { out.push({ type: "heading", level: h[1].length, text: h[2].trim(), id: slugify(h[2]) }); i++; continue }
    if (/^---+\s*$/.test(line)) { out.push({ type: "hr" }); i++; continue }
    if (line.startsWith("|") && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? "")) {
      const head = splitRow(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith("|")) rows.push(splitRow(lines[i++]))
      out.push({ type: "table", head, rows })
      continue
    }
    if (line.startsWith(">")) {
      const q: string[] = []
      while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^>\s?/, ""))
      out.push({ type: "quote", text: q.join(" ") })
      continue
    }
    const li = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/)
    if (li) {
      const ordered = /\d/.test(li[2])
      const items: string[] = []
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/)
        if (m) items.push(m[3])
        else if (/^\s{2,}\S/.test(lines[i]) && items.length) items[items.length - 1] += " " + lines[i].trim()
        else break
        i++
      }
      out.push({ type: "list", ordered, items })
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\||\s*([-*]|\d+\.)\s)/.test(lines[i])) para.push(lines[i++].trim())
    out.push({ type: "paragraph", text: para.join(" ") })
  }
  return out
}

export type Inline = { kind: "text" | "code" | "strong" | "em" | "link"; text: string; href?: string }

/** Divide texto em trechos inline: `codigo`, **negrito**, *italico* e [texto](destino). */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push({ kind: "text", text: text.slice(last, m.index) })
    if (m[1] !== undefined) out.push({ kind: "code", text: m[1] })
    else if (m[2] !== undefined) out.push({ kind: "strong", text: m[2] })
    else if (m[3] !== undefined) out.push({ kind: "em", text: m[3] })
    else out.push({ kind: "link", text: m[4], href: m[5] })
    last = m.index! + m[0].length
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) })
  return out
}

/**
 * Resolve o destino de um link de um arquivo .md para uma rota do site, ou mantem externos e ancoras.
 * Retorna null se o destino for um arquivo .md sem pagina correspondente.
 */
export function resolveDocLink(href: string): string | null {
  if (/^(https?:|mailto:|#|\/)/.test(href)) return href
  const [file, hash] = href.split("#")
  const base = file.split("/").pop() ?? ""
  if (/\.md$/i.test(base)) {
    const doc = markdownDocs.find((d) => d.file.split("/").pop()!.toLowerCase() === base.toLowerCase())
    return doc ? `/docs/${doc.slug}${hash ? `#${hash}` : ""}` : null
  }
  return href
}
