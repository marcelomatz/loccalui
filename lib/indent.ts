/** Identacao de codigo para o editor: Tab/Shift+Tab em varias linhas, Enter inteligente e Backspace por nivel. */

export type Edit = {
  /** Trecho [from, to) do texto original que e substituido. */
  from: number
  to: number
  text: string
  /** Selecao depois da edicao, em posicoes do texto novo. */
  selStart: number
  selEnd: number
}

/** Unidade de identacao: Tab para Go/Makefile, senao detecta o arquivo (tabs, 2 ou 4 espacos), padrao 2 espacos. */
export function indentUnit(fileName: string, text: string): string {
  if (/\.go$|(^|[\\/])makefile$|\.mk$/i.test(fileName)) return "\t"
  let tabs = 0
  const widths = new Map<number, number>()
  let prev = 0
  for (const line of text.split("\n").slice(0, 400)) {
    const m = /^([ \t]+)\S/.exec(line)
    if (!m) {
      if (line.trim()) prev = 0
      continue
    }
    if (m[1][0] === "\t") tabs++
    else {
      const d = Math.abs(m[1].length - prev)
      if (d > 0 && d <= 8) widths.set(d, (widths.get(d) ?? 0) + 1)
      prev = m[1].length
    }
  }
  let spaces = 0
  for (const n of widths.values()) spaces += n
  if (tabs > spaces) return "\t"
  let best = 2
  let bestN = 0
  for (const [w, n] of widths) if ((w === 2 || w === 4 || w === 8) && n > bestN) ((best = w), (bestN = n))
  return " ".repeat(best)
}

const lineStart = (t: string, pos: number) => t.lastIndexOf("\n", pos - 1) + 1
const lineEnd = (t: string, pos: number) => {
  const i = t.indexOf("\n", pos)
  return i < 0 ? t.length : i
}
const leading = (line: string) => /^[ \t]*/.exec(line)![0]

/** Remove um nivel de identacao do inicio de uma linha. */
function dedentLine(line: string, unit: string): string {
  if (line.startsWith("\t")) return line.slice(1)
  const w = unit === "\t" ? 4 : unit.length
  const m = /^ +/.exec(line)
  if (!m) return line
  return line.slice(Math.min(w, m[0].length))
}

/** Tab / Shift+Tab. Sem selecao multilinha, Tab insere um nivel e Shift+Tab remove da linha atual. */
export function tabEdit(t: string, s: number, e: number, shift: boolean, unit: string): Edit {
  const multi = t.slice(s, e).includes("\n")
  if (!shift && !multi) {
    // Ao lado do texto, alinha na proxima coluna multipla da unidade; no inicio da linha, insere o nivel inteiro.
    const col = s - lineStart(t, s)
    const ins = unit === "\t" ? "\t" : " ".repeat(unit.length - (col % unit.length))
    if (s === e) return { from: s, to: e, text: ins, selStart: s + ins.length, selEnd: s + ins.length }
    // Selecao dentro de uma linha: indenta a linha toda, mantendo a selecao.
  }
  const a = lineStart(t, s)
  // Uma selecao que termina no inicio de uma linha nao inclui essa linha.
  const endPos = e > s && t[e - 1] === "\n" ? e - 1 : e
  const b = lineEnd(t, endPos)
  const block = t.slice(a, b).split("\n")
  const out = block.map((l) => (shift ? dedentLine(l, unit) : l.length === 0 ? l : unit + l))
  const text = out.join("\n")
  const firstDelta = out[0].length - block[0].length
  const total = text.length - (b - a)
  return {
    from: a,
    to: b,
    text,
    selStart: Math.max(a, s + firstDelta),
    selEnd: Math.max(a, e + total),
  }
}

const OPEN_CLOSE: Record<string, string> = { "{": "}", "[": "]", "(": ")" }
const VOID_TAGS = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i

/** Enter: mantem a identacao e aumenta um nivel depois de `{ [ (` ou de uma tag aberta; entre `{}` abre o bloco. */
export function enterEdit(t: string, s: number, e: number, unit: string): Edit {
  const ls = lineStart(t, s)
  const before = t.slice(ls, s)
  const base = leading(before)
  const prevCh = t.slice(0, s).trimEnd().slice(-1)
  const nextCh = t[e] ?? ""
  const opened = OPEN_CLOSE[before.trimEnd().slice(-1)]
  // Tag HTML aberta logo antes do cursor: <div ...>  (nao fechada, nao void, nao comentario)
  const tag = /<([a-zA-Z][\w-]*)(?:\s[^<>]*)?>$/.exec(before.trimEnd())
  const htmlOpen = !!tag && !before.trimEnd().endsWith("/>") && !VOID_TAGS.test(tag[1])
  const closesHere = htmlOpen && t.slice(e).startsWith("</")
  const deeper = (opened !== undefined && prevCh !== "") || htmlOpen
  if (deeper && ((opened !== undefined && nextCh === opened) || closesHere)) {
    const mid = "\n" + base + unit
    const text = mid + "\n" + base
    return { from: s, to: e, text, selStart: s + mid.length, selEnd: s + mid.length }
  }
  const ins = "\n" + base + (deeper ? unit : "")
  return { from: s, to: e, text: ins, selStart: s + ins.length, selEnd: s + ins.length }
}

/** Backspace com o cursor so apos espacos de identacao: apaga ate o nivel anterior em vez de um espaco. */
export function backspaceEdit(t: string, s: number, e: number, unit: string): Edit | null {
  if (s !== e || unit === "\t") return null
  const ls = lineStart(t, s)
  const before = t.slice(ls, s)
  if (before.length === 0 || !/^ +$/.test(before)) return null
  const drop = before.length % unit.length || unit.length
  if (drop <= 1) return null
  return { from: s - drop, to: s, text: "", selStart: s - drop, selEnd: s - drop }
}
