<script lang="ts">
  import Dialog from "./Dialog.svelte"
  import type { DialogProps } from "./types.ts"

  let { open = $bindable(), ...rest }: Omit<DialogProps, "variant"> = $props()
</script>

<Dialog {...rest} bind:open variant="alert" />
