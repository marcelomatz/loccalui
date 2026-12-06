<script lang="ts">
  import Dialog from "./Dialog.svelte"
  import type { DialogProps } from "./types.ts"

  let { open = $bindable(), ...rest }: Omit<DialogProps, "variant"> = $props()
</script>

<Dialog side="right" {...rest} bind:open variant="sheet" />
