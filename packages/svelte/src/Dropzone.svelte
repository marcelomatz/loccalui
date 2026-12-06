<script lang="ts">
  import { bindDropzone, createDropzone, DROPZONE_LABELS, fill, formatBytes, getDropzoneProps, resolveLabels } from "@loccal/core"
  import Icon from "./Icon.svelte"
  import { reactive, toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { DropzoneProps } from "./types.ts"

  let { accept = "", multiple = true, maxSizeMb = 25, onFilesChange, hint, disabled = false, labels, locale }: DropzoneProps = $props()
  const loc = useLocale(() => locale)
  const machine = createDropzone<File>({ accept, multiple, maxSizeMb, disabled }, (f) => onFilesChange?.(f))
  const store = reactive(machine)
  const s = $derived(store.current)
  let root = $state<HTMLElement | null>(null)
  $effect(() => {
    machine.patch({ accept, multiple, maxSizeMb, disabled })
  })
  $effect(() => (root ? bindDropzone(root, machine) : undefined))
  const l = $derived(resolveLabels(DROPZONE_LABELS, loc.current, labels))
</script>

<div bind:this={root} {...toAttrs(getDropzoneProps(s, "root"))}>
  <label {...toAttrs(getDropzoneProps(s, "zone"))}>
    <span data-part="media"><Icon name="plus" /></span>
    <span data-part="text">{l.prompt} <span data-part="browse">{l.browse}</span></span>
    <span data-part="hint">{hint ?? fill(l.hint, { max: maxSizeMb })}</span>
    <input {...toAttrs(getDropzoneProps(s, "input"))} />
  </label>
  <ul {...toAttrs(getDropzoneProps(s, "list"))}>
    {#each s.files as f, i (f.name + i)}
      <li {...toAttrs(getDropzoneProps(s, "item"))}>
        <span data-part="name">{f.name}</span>
        <span data-part="size">{formatBytes(f.size)}</span>
        <button {...toAttrs(getDropzoneProps(s, "remove", f.name, fill(l.remove, { name: f.name })))}><Icon name="x" size={14} /></button>
      </li>
    {/each}
  </ul>
  <div {...toAttrs(getDropzoneProps(s, "status"))}>{s.rejected.length ? fill(l.rejected, { count: s.rejected.length }) : ""}</div>
</div>
