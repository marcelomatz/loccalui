<script lang="ts">
  import Dialog from "./Dialog.svelte"
  import type { DialogProps } from "./types.ts"

  let { open = $bindable(), ...rest }: Omit<DialogProps, "variant"> = $props()
</script>

<Dialog side="bottom" {...rest} bind:open variant="drawer" />
