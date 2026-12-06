"use client"
import { type ToastPosition, type ToastLabels, type Locale, getToastProps, getToasterProps, resolveLabels, toaster, TOAST_LABELS } from "@loccal/core"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export { toast } from "@loccal/core"

export interface ToasterProps {
  position?: ToastPosition
  labels?: Partial<ToastLabels>
  locale?: Locale
}

/** Area de notificacoes. Dispare com `toast("Salvo")` / `toast.success(...)`. Pausa com hover e foco. */
export function Toaster({ position = "bottom-right", labels, locale: localeProp }: ToasterProps) {
  const s = useMachine(toaster)
  const l = resolveLabels(TOAST_LABELS, useLocale(localeProp), labels)
  return (
    <div {...toReactProps(getToasterProps(position, l.region))} onPointerEnter={() => toaster.pause()} onPointerLeave={() => toaster.resume()} onFocus={() => toaster.pause()} onBlur={() => toaster.resume()}>
      {s.toasts.map((t) => (
        <div key={t.id} {...toReactProps(getToastProps(t))}>
          <div data-part="title">{t.message}</div>
          {t.description && <div data-part="description">{t.description}</div>}
          {t.action && (
            <button type="button" data-part="action" onClick={() => (t.action!.onClick?.(), toaster.dismiss(t.id))}>
              {t.action.label}
            </button>
          )}
          <button type="button" data-part="close" aria-label={l.dismiss} onClick={() => toaster.dismiss(t.id)}>
            <Icon name="x" />
          </button>
        </div>
      ))}
    </div>
  )
}

/** Mesmo componente, nome do registro. */
export const Sonner = Toaster
