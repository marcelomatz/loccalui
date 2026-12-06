"use client"

import * as React from "react"
import { languageForFile, tokenizeLinesOf, type LanguageId } from "@/lib/syntax"
import { cn } from "@/lib/utils"

type CodeViewProps = {
  /** Texto do arquivo. */
  code: string
  /** Linguagem (ex.: "go", "html", "ts"). Sem valor, e deduzida de `fileName`. */
  language?: LanguageId | string
  /** Nome do arquivo, usado para deduzir a linguagem. */
  fileName?: string
  /** Numeracao de linhas (padrao: ligada). */
  lineNumbers?: boolean
  /** Quebra de linha longa; desligada, rola na horizontal. */
  wrap?: boolean
  /** Primeira linha exibida na numeracao. */
  startLine?: number
  /** Linhas a destacar (1-based, relativas a `startLine`). */
  highlightLines?: number[]
  /** Rola ate esta linha (numero exibido, ja considerando `startLine`) e a destaca. */
  scrollToLine?: number
  /** Altura de cada linha em px (usada na virtualizacao; padrao 20). */
  lineHeight?: number
  className?: string
  "aria-label"?: string
}

const OVERSCAN = 40

/**
 * Visualizador de codigo com realce de sintaxe proprio (sem dependencias) e numeracao.
 * Sem quebra de linha, so as linhas visiveis entram no DOM, entao arquivos com dezenas de milhares de linhas rolam suave.
 */
function CodeView({ code, language, fileName, lineNumbers = true, wrap = false, startLine = 1, highlightLines, scrollToLine, lineHeight = 20, className, ...props }: CodeViewProps) {
  const lang = language ?? (fileName ? languageForFile(fileName) : "plaintext")
  const lines = React.useMemo(() => tokenizeLinesOf(code, lang), [code, lang])
  const marked = React.useMemo(() => new Set([...(highlightLines ?? []), ...(scrollToLine ? [scrollToLine - startLine + 1] : [])]), [highlightLines, scrollToLine, startLine])
  const ref = React.useRef<HTMLDivElement>(null)
  const [range, setRange] = React.useState({ from: 0, to: 120 })
  const virtual = !wrap && lines.length > 400

  const update = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    const from = Math.max(0, Math.floor(el.scrollTop / lineHeight) - OVERSCAN)
    const to = Math.min(lines.length, Math.ceil((el.scrollTop + el.clientHeight) / lineHeight) + OVERSCAN)
    setRange((r) => (r.from === from && r.to === to ? r : { from, to }))
  }, [lineHeight, lines.length])

  React.useLayoutEffect(update, [update, virtual])
  React.useEffect(() => {
    const el = ref.current
    if (!el || !virtual || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update, virtual])

  // Rola ate a linha pedida (centralizada): por conta propria quando virtualizado, pela linha real quando nao.
  React.useEffect(() => {
    const el = ref.current
    if (!el || !scrollToLine) return
    const idx = scrollToLine - startLine
    if (idx < 0 || idx >= lines.length) return
    if (virtual) {
      el.scrollTop = Math.max(0, idx * lineHeight - el.clientHeight / 3)
      update()
    } else {
      el.querySelector(`[data-line="${scrollToLine}"]`)?.scrollIntoView({ block: "center" })
    }
  }, [scrollToLine, startLine, lines, virtual, lineHeight, update])

  const gutter = String(startLine + lines.length - 1).length
  const from = virtual ? range.from : 0
  const to = virtual ? Math.min(range.to, lines.length) : lines.length
  const rows: React.ReactNode[] = []
  for (let i = from; i < to; i++) {
    rows.push(
      <div
        key={i}
        data-line={startLine + i}
        data-marked={marked.has(i + 1) || undefined}
        className={cn("flex min-w-max", wrap && "min-w-0", "data-[marked]:bg-accent/60")}
        style={{ minHeight: lineHeight, lineHeight: `${lineHeight}px` }}
      >
        {lineNumbers ? (
          <span aria-hidden className="sticky left-0 shrink-0 select-none bg-card pr-3 pl-3 text-right text-muted-foreground/70 tabular-nums" style={{ minWidth: `${gutter + 3}ch` }}>
            {startLine + i}
          </span>
        ) : (
          <span className="shrink-0 pl-3" />
        )}
        <span className={cn("pr-4", wrap ? "break-words whitespace-pre-wrap" : "whitespace-pre")}>
          {lines[i].length === 0
            ? "​"
            : lines[i].map((t, k) => (t.type === "plain" ? t.text : <span key={k} data-t={t.type}>{t.text}</span>))}
        </span>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      role="region"
      tabIndex={0}
      aria-label={props["aria-label"] ?? fileName}
      data-slot="code-view"
      data-language={lang}
      onScroll={virtual ? update : undefined}
      className={cn("h-full overflow-auto bg-card font-mono text-[13px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60", className)}
    >
      {virtual ? (
        <div style={{ height: lines.length * lineHeight, position: "relative" }}>
          <div style={{ position: "absolute", top: from * lineHeight, left: 0, right: 0 }}>{rows}</div>
        </div>
      ) : (
        <div className="py-2">{rows}</div>
      )}
    </div>
  )
}

export { CodeView }
export type { CodeViewProps }
