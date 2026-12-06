"use client"

import * as React from "react"
import { languageForFile, tokenizeLinesOf, type LanguageId } from "@/lib/syntax"
import { cn } from "@/lib/utils"

type CodeEditorProps = {
  /** Texto atual (controlado). Use `\n` como quebra de linha. */
  value: string
  /** Chamado a cada alteracao com o texto completo. */
  onValueChange: (value: string) => void
  /** Chamado em Ctrl+S / Cmd+S. O padrao do navegador (salvar pagina) e sempre impedido quando ha `onSave`. */
  onSave?: (value: string) => void
  /** Linguagem (ex.: "go", "html", "ts"). Sem valor, e deduzida de `fileName`. */
  language?: LanguageId | string
  /** Nome do arquivo, usado para deduzir a linguagem. */
  fileName?: string
  /** Numeracao de linhas (padrao: ligada). */
  lineNumbers?: boolean
  /** Tamanho da fonte em px (padrao 13). A familia vem de `style.fontFamily` ou da classe `font-mono`. */
  fontSize?: number
  /** Altura de cada linha em px (padrao: 1,55 x fontSize). */
  lineHeight?: number
  /** Largura de um Tab em colunas (padrao 4). */
  tabSize?: number
  /** Foco automatico ao montar. */
  autoFocus?: boolean
  /** Linha (1-based) onde colocar o cursor ao montar. */
  line?: number
  readOnly?: boolean
  className?: string
  style?: React.CSSProperties
  "aria-label"?: string
}

/** Acima deste numero de linhas o realce e desligado (o texto continua editavel). */
const HIGHLIGHT_LIMIT = 20000

/**
 * Editor de codigo sem dependencias: um textarea transparente sobre uma camada com o mesmo texto colorido
 * (o realce de `CodeView`), com numeracao, indentacao automatica e Tab. O textarea e quem rola; a camada colorida e a
 * numeracao acompanham o scroll. Nao quebra linhas (garante o alinhamento exato entre as camadas).
 */
function CodeEditor({
  value,
  onValueChange,
  onSave,
  language,
  fileName,
  lineNumbers = true,
  fontSize = 13,
  lineHeight,
  tabSize = 4,
  autoFocus = true,
  line,
  readOnly,
  className,
  style,
  ...props
}: CodeEditorProps) {
  const lh = lineHeight ?? Math.round(fontSize * 1.55)
  const lang = language ?? (fileName ? languageForFile(fileName) : "plaintext")
  const deferred = React.useDeferredValue(value)
  const lines = React.useMemo(() => {
    const raw = deferred.split("\n")
    return raw.length > HIGHLIGHT_LIMIT ? raw.map((l) => [{ type: "plain" as const, text: l }]) : tokenizeLinesOf(deferred, lang)
  }, [deferred, lang])
  const count = value.split("\n").length
  const ta = React.useRef<HTMLTextAreaElement>(null)
  const layer = React.useRef<HTMLDivElement>(null)
  const nums = React.useRef<HTMLDivElement>(null)

  const sync = React.useCallback(() => {
    const el = ta.current
    if (!el) return
    if (layer.current) {
      layer.current.scrollTop = el.scrollTop
      layer.current.scrollLeft = el.scrollLeft
    }
    if (nums.current) nums.current.style.transform = `translateY(${-el.scrollTop}px)`
  }, [])

  // Foco e posicao inicial do cursor.
  React.useEffect(() => {
    const el = ta.current
    if (!el) return
    if (autoFocus) el.focus({ preventScroll: true })
    let pos = 0
    if (line && line > 1) {
      const parts = el.value.split("\n")
      pos = parts.slice(0, Math.min(line - 1, parts.length - 1)).reduce((n, l) => n + l.length + 1, 0)
      el.scrollTop = Math.max(0, (line - 1) * lh - el.clientHeight / 3)
    }
    el.setSelectionRange(pos, pos)
    sync()
    // so na montagem
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const insert = (el: HTMLTextAreaElement, text: string) => {
    // execCommand preserva o desfazer (Ctrl+Z); setRangeText e o plano B.
    if (document.execCommand?.("insertText", false, text)) return
    el.setRangeText(text, el.selectionStart, el.selectionEnd, "end")
    onValueChange(el.value)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && onSave) {
      e.preventDefault()
      e.stopPropagation()
      onSave(el.value)
      return
    }
    if (readOnly || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault()
      insert(el, lang === "go" || lang === "makefile" ? "\t" : "  ")
    } else if (e.key === "Enter" && !e.shiftKey) {
      // Mantem a indentacao da linha atual.
      const start = el.value.lastIndexOf("\n", el.selectionStart - 1) + 1
      const indent = /^[ \t]*/.exec(el.value.slice(start, el.selectionStart))?.[0] ?? ""
      e.preventDefault()
      insert(el, "\n" + indent)
    }
  }

  const font: React.CSSProperties = { fontSize, lineHeight: `${lh}px`, fontVariantLigatures: "none", tabSize, ...style }
  return (
    <div
      data-slot="code-editor"
      data-language={lang}
      style={font}
      className={cn("relative flex size-full min-h-0 overflow-hidden bg-card font-mono text-foreground", className)}
    >
      {lineNumbers ? (
        <div aria-hidden className="shrink-0 overflow-hidden py-2 pr-[1.2ch] pl-3 text-right text-muted-foreground/70 tabular-nums select-none" style={{ minWidth: `${String(count).length + 4}ch` }}>
          <div ref={nums}>
            {Array.from({ length: count }, (_, i) => (
              <div key={i} style={{ height: lh }}>{i + 1}</div>
            ))}
          </div>
        </div>
      ) : (
        <div aria-hidden className="w-3 shrink-0" />
      )}
      <div className="relative min-w-0 flex-1">
        {/* Camada colorida: reaproveita as cores de CodeView, que sao escopadas por data-slot="code-view". */}
        <div ref={layer} aria-hidden data-slot="code-view" className="pointer-events-none absolute inset-0 overflow-hidden py-2 pr-4 whitespace-pre">
          {lines.map((l, i) => (
            <div key={i} style={{ height: lh }}>
              {l.length === 0 ? "​" : l.map((t, k) => (t.type === "plain" ? t.text : <span key={k} data-t={t.type}>{t.text}</span>))}
            </div>
          ))}
        </div>
        <textarea
          ref={ta}
          value={value}
          readOnly={readOnly}
          wrap="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={props["aria-label"] ?? fileName}
          aria-multiline
          onChange={(e) => onValueChange(e.target.value)}
          onScroll={sync}
          onKeyDown={onKeyDown}
          className="absolute inset-0 size-full resize-none overflow-auto [scrollbar-width:thin] border-0 bg-transparent py-2 pr-4 whitespace-pre text-transparent caret-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60"
          style={{ font: "inherit", tabSize }}
        />
      </div>
    </div>
  )
}

export { CodeEditor }
export type { CodeEditorProps }
