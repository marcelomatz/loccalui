<script lang="ts">
  import { bindDialog, createDialog, DIALOG_LABELS, getDialogProps, resolveLabels } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { DialogProps } from "./types.ts"

  let { variant = "dialog", side, open = $bindable(), defaultOpen = false, onOpenChange, title, description, trigger, footer, modal = true, closeOnEscape = true, closeOnOutside = variant !== "alert", labels, locale, children }: DialogProps = $props()
  const base = $props.id()
  const loc = useLocale(() => locale)
  const machine = createDialog({ open: open ?? defaultOpen, modal, closeOnEscape, closeOnOutside }, (next) => {
    open = next
    onOpenChange?.(next)
  })
  const store = reactive(machine)
  const s = $derived(store.current)
  let content = $state<HTMLElement | null>(null)
  let backdrop = $state<HTMLElement | null>(null)

  $effect(() => {
    if (open !== undefined) machine.patch({ open })
  })
  $effect(() => {
    machine.patch({ modal, closeOnEscape, closeOnOutside })
  })
  $effect(() => (content ? bindDialog({ content, backdrop }, machine) : undefined))

  const l = $derived(resolveLabels(DIALOG_LABELS, loc.current, labels))
  const ids = $derived({ content: `${base}-content`, title: `${base}-title`, description: `${base}-desc` })
</script>

{@render trigger?.({ ...toAttrs(getDialogProps(s, "trigger", ids)), onclick: () => machine.send({ type: "TOGGLE" }) })}
<div bind:this={backdrop} {...toAttrs(getDialogProps(s, "backdrop", ids))}></div>
<div bind:this={content} {...toAttrs(getDialogProps(s, "content", ids, l, { title: true, description: !!description, variant, side }))}>
  <h2 {...toAttrs(getDialogProps(s, "title", ids))}>{title}</h2>
  {#if description}<p {...toAttrs(getDialogProps(s, "description", ids))}>{description}</p>{/if}
  {@render children?.()}
  {#if footer}<div data-part="footer">{@render footer()}</div>{/if}
  {#if variant !== "alert"}<button {...toAttrs(getDialogProps(s, "close", ids, l))}><Icon name="x" /></button>{/if}
</div>
