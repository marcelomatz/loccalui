"use client"

import * as React from "react"
import { MinusIcon, SquareIcon, XIcon, CopyIcon } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import type { Platform } from "@/lib/platform"


type WindowLabels = { minimise: string; maximise: string; restore: string; close: string }

const DEFAULT_WINDOW_LABELS: WindowLabels = {
  minimise: "Minimizar janela",
  maximise: "Maximizar janela",
  restore: "Restaurar janela",
  close: "Fechar janela",
}

type WindowContextValue = {
  labels: WindowLabels
  platform: Platform
  maximised: boolean
  onMinimise?: () => void
  onToggleMaximise?: () => void
  onClose?: () => void
}

const WindowContext = React.createContext<WindowContextValue>({
  platform: "mac",
  maximised: false,
  labels: DEFAULT_WINDOW_LABELS,
})

function useWindowFrame() {
  return React.useContext(WindowContext)
}

type WindowFrameProps = React.ComponentProps<"div"> & {
  platform?: Platform
  maximised?: boolean
  onMinimise?: () => void
  onToggleMaximise?: () => void
  onClose?: () => void
  /** Textos acessiveis dos controles da janela (i18n). */
  labels?: Partial<WindowLabels>
}

function WindowFrame({
  platform = "mac",
  maximised = false,
  onMinimise,
  onToggleMaximise,
  onClose,
  labels,
  className,
  children,
  ...props
}: WindowFrameProps) {
  const merged = React.useMemo(() => ({ ...DEFAULT_WINDOW_LABELS, ...labels }), [labels])
  return (
    <WindowContext.Provider
      value={{ platform, maximised, onMinimise, onToggleMaximise, onClose, labels: merged }}
    >
      <div
        data-slot="window-frame"
        data-platform={platform}
        className={cn(
          "flex flex-col overflow-hidden bg-background text-foreground shadow-floating",
          maximised ? "rounded-none" : "rounded-xl",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </WindowContext.Provider>
  )
}

function TrafficLights() {
  const { onClose, onMinimise, onToggleMaximise, labels } = useWindowFrame()
  const base =
    "group/light relative flex size-3 items-center justify-center rounded-full bg-foreground/15 ring-1 ring-inset ring-foreground/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <div className="group/lights wails-no-drag flex items-center gap-2 pl-3.5">
      <button
        type="button"
        aria-label={labels.close}
        onClick={onClose}
        className={cn(base, "group-hover/lights:bg-destructive")}
      >
        <XIcon className="size-2 text-background opacity-0 group-hover/lights:opacity-80" strokeWidth={3} />
      </button>
      <button
        type="button"
        aria-label={labels.minimise}
        onClick={onMinimise}
        className={cn(base, "group-hover/lights:bg-warning")}
      >
        <MinusIcon className="size-2 text-background opacity-0 group-hover/lights:opacity-80" strokeWidth={3} />
      </button>
      <button
        type="button"
        aria-label={labels.maximise}
        onClick={onToggleMaximise}
        className={cn(base, "group-hover/lights:bg-success")}
      >
        <SquareIcon className="size-1.5 text-background opacity-0 group-hover/lights:opacity-80" strokeWidth={3} />
      </button>
    </div>
  )
}

function WindowsControls() {
  const { onClose, onMinimise, onToggleMaximise, maximised, labels } = useWindowFrame()
  const base =
    "flex h-full w-11 items-center justify-center text-muted-foreground transition-colors outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:bg-foreground/10"
  return (
    <div className="wails-no-drag ml-auto flex h-full items-stretch">
      <button type="button" aria-label={labels.minimise} onClick={onMinimise} className={base}>
        <MinusIcon className="size-3.5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label={maximised ? labels.restore : labels.maximise}
        onClick={onToggleMaximise}
        className={base}
      >
        {maximised ? (
          <CopyIcon className="size-3 -scale-x-100" strokeWidth={1.5} />
        ) : (
          <SquareIcon className="size-3" strokeWidth={1.5} />
        )}
      </button>
      <button
        type="button"
        aria-label={labels.close}
        onClick={onClose}
        className={cn(base, "hover:bg-destructive hover:text-primary-foreground dark:hover:text-foreground")}
      >
        <XIcon className="size-4" strokeWidth={1.5} />
      </button>
    </div>
  )
}

type TitleBarProps = React.ComponentProps<"header"> & {
  title?: React.ReactNode
  icon?: React.ReactNode
}

/** Controles no estilo GTK/libadwaita (GNOME, KDE com Breeze compativel): circulos discretos a direita. */
function LinuxControls() {
  const { onClose, onMinimise, onToggleMaximise, maximised, labels } = useWindowFrame()
  const base =
    "flex size-6 items-center justify-center rounded-full bg-foreground/8 text-foreground/80 transition-colors outline-none hover:bg-foreground/15 focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <div className="wails-no-drag ml-auto flex items-center gap-1.5 pr-2.5">
      <button type="button" aria-label={labels.minimise} onClick={onMinimise} className={base}>
        <MinusIcon className="size-3" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        aria-label={maximised ? labels.restore : labels.maximise}
        onClick={onToggleMaximise}
        className={base}
      >
        {maximised ? (
          <CopyIcon className="size-2.5 -scale-x-100" strokeWidth={1.75} />
        ) : (
          <SquareIcon className="size-2.5" strokeWidth={1.75} />
        )}
      </button>
      <button
        type="button"
        aria-label={labels.close}
        onClick={onClose}
        className={cn(base, "hover:bg-destructive hover:text-primary-foreground dark:hover:text-foreground")}
      >
        <XIcon className="size-3" strokeWidth={1.75} />
      </button>
    </div>
  )
}

function TitleBar({ title, icon, className, children, ...props }: TitleBarProps) {
  const { platform, onToggleMaximise } = useWindowFrame()
  return (
    <header
      data-slot="title-bar"
      onDoubleClick={onToggleMaximise}
      className={cn(
        "wails-drag relative flex h-10 shrink-0 items-center gap-3 border-b bg-sidebar text-sm select-none",
        className
      )}
      {...props}
    >
      {platform === "mac" ? <TrafficLights /> : null}
      <div
        className={cn(
          "flex min-w-0 items-center gap-2",
          platform === "mac" || platform === "linux"
            ? "pointer-events-none absolute inset-x-0 justify-center"
            : "pl-3"
        )}
      >
        {icon ? <span className="flex size-4 items-center justify-center text-muted-foreground [&_svg]:size-4">{icon}</span> : null}
        {title ? <span className="truncate text-[13px] font-medium text-foreground/80">{title}</span> : null}
      </div>
      {children ? (
        <div className={cn("wails-no-drag relative flex items-center gap-1", platform === "mac" ? "ml-auto pr-2" : platform === "linux" ? "ml-auto pr-1" : "ml-auto")}>
          {children}
        </div>
      ) : null}
      {platform === "windows" ? <WindowsControls /> : null}
      {platform === "linux" ? <LinuxControls /> : null}
    </header>
  )
}

function WindowBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="window-body"
      className={cn("relative flex min-h-0 flex-1", className)}
      {...props}
    />
  )
}

export { WindowFrame, TitleBar, WindowBody, useWindowFrame }
export type { Platform }
