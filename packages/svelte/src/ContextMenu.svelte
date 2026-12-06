<script lang="ts">
  import Floating from "./Floating.svelte"
  import type { FloatingProps } from "./types.ts"

  let { open = $bindable(), ...rest }: FloatingProps = $props()
</script>

<Floating kind="context-menu" bind:open {...rest} />
