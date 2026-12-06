"use client"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { bindDropzone, bindLocaleSwitch, bindMenubar, createDropzone, DROPZONE_LABELS, fill, formatBytes, getDropzoneProps, getLocaleOptionProps, getLocaleSwitchProps, LOCALES, LOCALE_SWITCH_LABELS, resolveLabels, shellFromValue, shellOptions, shellToValue, type DropzoneLabels, type Locale, type MenuItem } from "@loccal/core"
import { DropdownMenu } from "./floating.tsx"
import { Icon } from "./icon.tsx"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"
import { Select } from "./select.tsx"

export interface LocaleSwitchProps {
  label?: string
  locale?: Locale
}
/** PT | EN | ES: troca o idioma global (setas movem e selecionam). */
export function LocaleSwitch({ label, locale: localeProp }: LocaleSwitchProps) {
  const current = useLocale()
  const l = resolveLabels(LOCALE_SWITCH_LABELS, useLocale(localeProp), undefined)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => bindLocaleSwitch(ref.current!), [])
  return (
    <div ref={ref} {...toReactProps(getLocaleSwitchProps(label ?? l.label))}>
      {LOCALES.map((item) => (
        <button key={item.id} {...toReactProps(getLocaleOptionProps(current, item))}>
          {item.short}
        </button>
      ))}
    </div>
  )
}

export interface ShellPickerProps {
  shells: string[]
  /** Caminho escolhido; "" = deteccao automatica. */
  value?: string
  onValueChange?: (shell: string) => void
  /** Texto do item automatico; omita para nao oferecer a opcao. */
  autoLabel?: string
  placeholder?: string
  disabled?: boolean
}
export function ShellPicker({ shells, value = "", onValueChange, autoLabel, placeholder, disabled }: ShellPickerProps) {
  return <Select options={shellOptions(shells, autoLabel)} value={shellToValue(value, !!autoLabel)} onValueChange={(v) => onValueChange?.(shellFromValue(v))} placeholder={placeholder} disabled={disabled} />
}

export interface MenubarMenu {
  label: string
  items: MenuItem[]
}
export interface MenubarProps {
  menus: MenubarMenu[]
  onSelect?: (menu: string, value: string) => void
}
/** Barra de menus: um DropdownMenu por entrada; setas trocam de menu. */
export function Menubar({ menus, onSelect }: MenubarProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => bindMenubar(ref.current!), [])
  return (
    <div ref={ref} role="menubar">
      {menus.map((m) => (
        <DropdownMenu key={m.label} items={m.items} onSelect={(v) => onSelect?.(m.label, v)} trigger={(p) => <button type="button" {...p}>{m.label}</button>} />
      ))}
    </div>
  )
}

export interface DropzoneProps {
  accept?: string
  multiple?: boolean
  maxSizeMb?: number
  onFilesChange?: (files: File[]) => void
  hint?: string
  disabled?: boolean
  labels?: Partial<DropzoneLabels>
  locale?: Locale
}
export function Dropzone({ accept = "", multiple = true, maxSizeMb = 25, onFilesChange, hint, disabled = false, labels, locale: localeProp }: DropzoneProps) {
  const l = resolveLabels(DROPZONE_LABELS, useLocale(localeProp), labels)
  const cb = useRef(onFilesChange)
  cb.current = onFilesChange
  const [machine] = useState(() => createDropzone<File>({ accept, multiple, maxSizeMb, disabled }, (f) => cb.current?.(f)))
  const s = useMachine(machine)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    machine.patch({ accept, multiple, maxSizeMb, disabled })
  }, [accept, multiple, maxSizeMb, disabled, machine])
  useEffect(() => bindDropzone(ref.current!, machine), [machine])
  return (
    <div ref={ref} {...toReactProps(getDropzoneProps(s, "root"))}>
      <label {...toReactProps(getDropzoneProps(s, "zone"))}>
        <span data-part="media">
          <Icon name="plus" />
        </span>
        <span data-part="text">
          {l.prompt} <span data-part="browse">{l.browse}</span>
        </span>
        <span data-part="hint">{hint ?? fill(l.hint, { max: maxSizeMb })}</span>
        <input {...toReactProps(getDropzoneProps(s, "input"))} />
      </label>
      <ul {...toReactProps(getDropzoneProps(s, "list"))}>
        {s.files.map((f, i) => (
          <li key={`${f.name}-${i}`} {...toReactProps(getDropzoneProps(s, "item"))}>
            <span data-part="name">{f.name}</span>
            <span data-part="size">{formatBytes(f.size)}</span>
            <button {...toReactProps(getDropzoneProps(s, "remove", f.name, fill(l.remove, { name: f.name })))}>
              <Icon name="x" size={14} />
            </button>
          </li>
        ))}
      </ul>
      <div {...toReactProps(getDropzoneProps(s, "status"))}>{s.rejected.length ? fill(l.rejected, { count: s.rejected.length }) : ""}</div>
    </div>
  )
}
