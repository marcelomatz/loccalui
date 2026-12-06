"use client"

import * as React from "react"
import "@xterm/xterm/css/xterm.css"
import type { Terminal as XTerm } from "@xterm/xterm"
import type { FitAddon } from "@xterm/addon-fit"
import type { SearchAddon } from "@xterm/addon-search"
import { cn } from "@/lib/utils"
import { getTerminalPreset, type TerminalTheme } from "@/lib/terminal-themes"

/**
 * Contrato entre a view e o backend (Wails, WebSocket, mock...). A view nunca importa o runtime
 * do Wails: quem monta o componente fornece o transporte.
 */
type TerminalTransport = {
  /** Envia o que o usuario digitou ou colou para o processo. */
  write: (data: string) => void | Promise<void>
  /** Informa o novo tamanho em colunas e linhas. */
  resize: (cols: number, rows: number) => void | Promise<void>
  /** Registra o consumidor da saida do processo. Devolve a funcao que cancela o registro. */
  subscribe: (onData: (chunk: string) => void) => () => void
}

type TerminalViewHandle = {
  focus: () => void
  clear: () => void
  fit: () => void
  /** Escreve texto direto na tela (nao envia ao processo). */
  write: (data: string) => void
  paste: (text: string) => void
  getSelection: () => string
  findNext: (term: string) => boolean
  findPrevious: (term: string) => boolean
  clearSearch: () => void
}

type TerminalViewProps = {
  transport: TerminalTransport
  /** Id de um preset de `terminalPresets`, ou um tema completo. */
  theme?: string | TerminalTheme
  fontFamily?: string
  fontSize?: number
  lineHeight?: number
  scrollback?: number
  copyOnSelect?: boolean
  cursorBlink?: boolean
  /** Quando verdadeiro, a view toma o foco (por exemplo, ao ser a aba ativa). */
  active?: boolean
  /** Linhas escritas antes da subscricao (ex.: scrollback recuperado do backend). */
  initialContent?: string
  onTitleChange?: (title: string) => void
  onReady?: (size: { cols: number; rows: number }) => void
  className?: string
}

const DEFAULT_FONT = '"Cascadia Code", "JetBrains Mono", Consolas, monospace'

function resolveTheme(theme: TerminalViewProps["theme"]): TerminalTheme {
  return typeof theme === "object" && theme ? theme : getTerminalPreset(theme ?? "loccal-dark").theme
}

const TerminalView = React.forwardRef<TerminalViewHandle, TerminalViewProps>(function TerminalView(
  {
    transport,
    theme,
    fontFamily = DEFAULT_FONT,
    fontSize = 14,
    lineHeight = 1.2,
    scrollback = 1000,
    copyOnSelect = false,
    cursorBlink = true,
    active = true,
    initialContent,
    onTitleChange,
    onReady,
    className,
  },
  ref
) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const termRef = React.useRef<XTerm | null>(null)
  const fitRef = React.useRef<FitAddon | null>(null)
  const searchRef = React.useRef<SearchAddon | null>(null)
  // As props que mudam sem recriar o terminal ficam em refs para os handlers estaveis.
  const transportRef = React.useRef(transport)
  const copyRef = React.useRef(copyOnSelect)
  const onTitleRef = React.useRef(onTitleChange)
  const onReadyRef = React.useRef(onReady)
  transportRef.current = transport
  copyRef.current = copyOnSelect
  onTitleRef.current = onTitleChange
  onReadyRef.current = onReady
  const lastSize = React.useRef({ cols: 0, rows: 0 })

  const fit = React.useCallback(() => {
    const term = termRef.current
    const addon = fitRef.current
    const host = hostRef.current
    if (!term || !addon || !host || host.clientWidth === 0 || host.clientHeight === 0) return
    try {
      addon.fit()
    } catch {
      return
    }
    const { cols, rows } = term
    if (cols !== lastSize.current.cols || rows !== lastSize.current.rows) {
      lastSize.current = { cols, rows }
      void transportRef.current.resize(cols, rows)
    }
  }, [])

  React.useImperativeHandle(
    ref,
    () => ({
      focus: () => termRef.current?.focus(),
      clear: () => termRef.current?.clear(),
      fit,
      write: (data) => termRef.current?.write(data),
      paste: (text) => termRef.current?.paste(text),
      getSelection: () => termRef.current?.getSelection() ?? "",
      findNext: (term) => searchRef.current?.findNext(term) ?? false,
      findPrevious: (term) => searchRef.current?.findPrevious(term) ?? false,
      clearSearch: () => searchRef.current?.clearDecorations(),
    }),
    [fit]
  )

  // Criacao unica: o transporte e as demais opcoes sao lidos por refs ou aplicados nos efeitos abaixo.
  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let disposed = false
    let cleanup: (() => void) | undefined

    void (async () => {
      const [{ Terminal }, { FitAddon }, { SearchAddon }, { WebLinksAddon }] = await Promise.all([
        import("@xterm/xterm"),
        import("@xterm/addon-fit"),
        import("@xterm/addon-search"),
        import("@xterm/addon-web-links"),
      ])
      if (disposed) return

      const term = new Terminal({
        allowProposedApi: true,
        cursorBlink,
        fontFamily,
        fontSize,
        lineHeight,
        scrollback,
        theme: resolveTheme(theme),
        convertEol: false,
      })
      const fitAddon = new FitAddon()
      const searchAddon = new SearchAddon()
      term.loadAddon(fitAddon)
      term.loadAddon(searchAddon)
      term.loadAddon(new WebLinksAddon())
      term.open(host)
      termRef.current = term
      fitRef.current = fitAddon
      searchRef.current = searchAddon

      // WebGL quando disponivel; o renderer DOM/canvas padrao do xterm e o fallback.
      let webgl: { dispose: () => void } | undefined
      void import("@xterm/addon-webgl")
        .then(({ WebglAddon }) => {
          if (disposed) return
          const addon = new WebglAddon()
          addon.onContextLoss(() => addon.dispose())
          term.loadAddon(addon)
          webgl = addon
        })
        .catch(() => {})

      // Ctrl+C copia quando ha selecao; Ctrl+V cola. O restante segue para o processo.
      term.attachCustomKeyEventHandler((e) => {
        if (e.type !== "keydown" || !e.ctrlKey || e.altKey || e.metaKey) return true
        const key = e.key.toLowerCase()
        if (key === "c" && !e.shiftKey && term.hasSelection()) {
          void navigator.clipboard?.writeText(term.getSelection())
          term.clearSelection()
          return false
        }
        if (key === "v") {
          e.preventDefault()
          void navigator.clipboard?.readText().then((text) => text && term.paste(text))
          return false
        }
        if (key === "c" && e.shiftKey && term.hasSelection()) {
          void navigator.clipboard?.writeText(term.getSelection())
          return false
        }
        return true
      })

      const disposables = [
        term.onData((data) => void transportRef.current.write(data)),
        term.onTitleChange((title) => onTitleRef.current?.(title)),
        term.onSelectionChange(() => {
          if (copyRef.current && term.hasSelection()) void navigator.clipboard?.writeText(term.getSelection())
        }),
      ]

      if (initialContent) term.write(initialContent)
      const unsubscribe = transportRef.current.subscribe((chunk) => term.write(chunk))

      let frame = 0
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(fit)
      })
      observer.observe(host)

      fit()
      onReadyRef.current?.({ cols: term.cols, rows: term.rows })

      cleanup = () => {
        cancelAnimationFrame(frame)
        observer.disconnect()
        unsubscribe()
        disposables.forEach((d) => d.dispose())
        webgl?.dispose()
        term.dispose()
        termRef.current = null
        fitRef.current = null
        searchRef.current = null
        lastSize.current = { cols: 0, rows: 0 }
      }
      if (disposed) cleanup()
    })()

    return () => {
      disposed = true
      cleanup?.()
    }
    // Recriar o terminal perderia o historico visivel: opcoes de aparencia tem efeitos proprios.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    const term = termRef.current
    if (term) term.options.theme = resolveTheme(theme)
  }, [theme])

  React.useEffect(() => {
    const term = termRef.current
    if (!term) return
    term.options.fontFamily = fontFamily
    term.options.fontSize = fontSize
    term.options.lineHeight = lineHeight
    term.options.scrollback = scrollback
    term.options.cursorBlink = cursorBlink
    fit()
  }, [fontFamily, fontSize, lineHeight, scrollback, cursorBlink, fit])

  React.useEffect(() => {
    if (active) {
      termRef.current?.focus()
      fit()
    }
  }, [active, fit])

  const background = resolveTheme(theme).background
  return (
    <div
      data-slot="terminal-view"
      data-active={active}
      className={cn("size-full min-h-0 min-w-0 overflow-hidden p-1.5", className)}
      style={{ backgroundColor: background }}
    >
      <div ref={hostRef} className="size-full" />
    </div>
  )
})

export { TerminalView }
export type { TerminalTransport, TerminalViewHandle, TerminalViewProps }
