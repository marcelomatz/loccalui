<script lang="ts">
  import { bindMenubar } from "@loccal/core"
  import DropdownMenu from "./DropdownMenu.svelte"
  import type { MenubarProps } from "./types.ts"

  let { menus, onSelect }: MenubarProps = $props()
  let root = $state<HTMLElement | null>(null)
  $effect(() => (root ? bindMenubar(root) : undefined))
</script>

<div bind:this={root} role="menubar">
  {#each menus as m (m.label)}
    <DropdownMenu items={m.items} onSelect={(v) => onSelect?.(m.label, v)}>
      {#snippet trigger(p)}<button type="button" {...p}>{m.label}</button>{/snippet}
    </DropdownMenu>
  {/each}
</div>
