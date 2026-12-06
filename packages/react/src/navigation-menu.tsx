"use client"
import { useEffect, useId, useRef, useState } from "react"
import { bindNavigationMenu, createNavigationMenu, getNavigationMenuProps, hasPanel, NAVIGATION_MENU_LABELS, resolveLabels, type Locale, type NavigationMenuLabels, type NavMenuItem } from "@loccal/core"
import { useLocale } from "./locale.ts"
import { useMachine } from "./use-machine.ts"
import { toReactProps } from "./props.ts"

export interface NavigationMenuProps {
  items: NavMenuItem[]
  onOpenChange?: (open: string | null) => void
  "aria-label"?: string
  labels?: Partial<NavigationMenuLabels>
  locale?: Locale
}

export function NavigationMenu({ items, onOpenChange, "aria-label": ariaLabel, labels, locale: localeProp }: NavigationMenuProps) {
  const base = useId()
  const l = resolveLabels(NAVIGATION_MENU_LABELS, useLocale(localeProp), labels)
  const [machine] = useState(() => createNavigationMenu({ items }))
  const s = useMachine(machine)
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    machine.send({ type: "SET_ITEMS", items })
  }, [items, machine])
  useEffect(() => bindNavigationMenu(root.current!, machine), [machine])
  const last = useRef<string | null>(null)
  useEffect(() => {
    if (last.current !== s.open) {
      last.current = s.open
      onOpenChange?.(s.open)
    }
  })
  return (
    <nav ref={root} {...toReactProps(getNavigationMenuProps(s, "root", base, { label: ariaLabel ?? l.label }))}>
      <ul {...toReactProps(getNavigationMenuProps(s, "list", base))}>
        {s.items.map((item) => (
          <li key={item.id} {...toReactProps(getNavigationMenuProps(s, "item", base, { item }))}>
            {hasPanel(item) ? (
              <>
                <button {...toReactProps(getNavigationMenuProps(s, "trigger", base, { item }))}>
                  {item.label}
                  <span data-part="chevron" aria-hidden="true">▾</span>
                </button>
                <div {...toReactProps(getNavigationMenuProps(s, "panel", base, { item }))}>
                  {item.title ? <div data-part="panel-title">{item.title}</div> : null}
                  {item.links!.map((link) => (
                    <a key={link.href} {...toReactProps(getNavigationMenuProps(s, "panel-link", base, { link }))}>
                      <span data-part="panel-link-label">{link.label}</span>
                      {link.description ? <span data-part="panel-link-description">{link.description}</span> : null}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <a {...toReactProps(getNavigationMenuProps(s, "link", base, { item }))}>{item.label}</a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
