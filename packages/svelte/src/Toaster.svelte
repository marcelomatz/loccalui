<script lang="ts">
  import { getToastProps, getToasterProps, resolveLabels, toaster, TOAST_LABELS } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { ToasterProps } from "./types.ts"

  let { position = "bottom-right", labels, locale }: ToasterProps = $props()
  const store = reactive(toaster)
  const loc = useLocale(() => locale)
  const l = $derived(resolveLabels(TOAST_LABELS, loc.current, labels))
</script>

<div {...toAttrs(getToasterProps(position, l.region))} role="region" onpointerenter={() => toaster.pause()} onpointerleave={() => toaster.resume()} onfocusin={() => toaster.pause()} onfocusout={() => toaster.resume()}>
  {#each store.current.toasts as t (t.id)}
    <div {...toAttrs(getToastProps(t))}>
      <div data-part="title">{t.message}</div>
      {#if t.description}<div data-part="description">{t.description}</div>{/if}
      {#if t.action}<button type="button" data-part="action" onclick={() => { t.action?.onClick?.(); toaster.dismiss(t.id) }}>{t.action.label}</button>{/if}
      <button type="button" data-part="close" aria-label={l.dismiss} onclick={() => toaster.dismiss(t.id)}><Icon name="x" /></button>
    </div>
  {/each}
</div>
