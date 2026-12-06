"use client"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { type DialogSide, type DialogVariant, bindDialog, createDialog, DIALOG_LABELS, getDialogProps, resolveLabels, type DialogLabels, type Locale } from "@loccal/core"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface DialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** Render prop do gatilho: espalhe `props` no botao. */
  trigger?: (props: Record<string, unknown>) => ReactNode
  footer?: ReactNode
  /** sheet e drawer deslizam de `side`; alert exige acao explicita (sem fechar fora, sem botao fechar). */
  variant?: DialogVariant
  side?: DialogSide
  modal?: boolean
  closeOnEscape?: boolean
  closeOnOutside?: boolean
  labels?: Partial<DialogLabels>
  locale?: Locale
  children?: ReactNode
}

export function Dialog({ variant = "dialog", side, open, defaultOpen = false, onOpenChange, title, description, trigger, footer, modal = true, closeOnEscape = true, closeOnOutside = variant !== "alert", labels, locale: localeProp, children }: DialogProps) {
  const base = useId()
  const locale = useLocale(localeProp)
  const latest = useRef({ open, onOpenChange })
  latest.current = { open, onOpenChange }
  const ref = useRef<ReturnType<typeof createDialog>>(null)
  const [machine] = useState(() =>
    createDialog({ open: open ?? defaultOpen, modal, closeOnEscape, closeOnOutside }, (next) => {
      latest.current.onOpenChange?.(next)
      // Controlado: o pai decide; volta ao valor da prop ate ele atualizar.
      if (latest.current.open !== undefined) queueMicrotask(() => ref.current?.patch({ open: latest.current.open! }))
    }),
  )
  ref.current = machine
  const s = useMachine(machine)
  const contentRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open !== undefined) machine.patch({ open })
  }, [open, machine])
  useEffect(() => {
    machine.patch({ modal, closeOnEscape, closeOnOutside })
  }, [modal, closeOnEscape, closeOnOutside, machine])
  useEffect(() => bindDialog({ content: contentRef.current!, backdrop: backdropRef.current }, machine), [machine])

  const l = resolveLabels(DIALOG_LABELS, locale, labels)
  const ids = { content: `${base}-content`, title: `${base}-title`, description: `${base}-desc` }
  const has = { title: true, description: description != null, variant, side }
  return (
    <>
      {trigger?.({ ...toReactProps(getDialogProps(s, "trigger", ids)), onClick: () => machine.send({ type: "TOGGLE" }) })}
      <div ref={backdropRef} {...toReactProps(getDialogProps(s, "backdrop", ids))} />
      <div ref={contentRef} {...toReactProps(getDialogProps(s, "content", ids, l, has))}>
        <h2 {...toReactProps(getDialogProps(s, "title", ids))}>{title}</h2>
        {description != null && <p {...toReactProps(getDialogProps(s, "description", ids))}>{description}</p>}
        {children}
        {footer && <div data-part="footer">{footer}</div>}
        {variant !== "alert" && (
          <button {...toReactProps(getDialogProps(s, "close", ids, l))}>
            <Icon name="x" />
          </button>
        )}
      </div>
    </>
  )
}

/** Painel lateral: `<Sheet side="left">`. */
export const Sheet = (p: Omit<DialogProps, "variant">) => <Dialog side="right" {...p} variant="sheet" />
/** Gaveta inferior (padrao) ou lateral. */
export const Drawer = (p: Omit<DialogProps, "variant">) => <Dialog side="bottom" {...p} variant="drawer" />
/** Confirmacao: role=alertdialog, nao fecha ao clicar fora e nao tem botao de fechar. */
export const AlertDialog = (p: Omit<DialogProps, "variant">) => <Dialog {...p} variant="alert" />
