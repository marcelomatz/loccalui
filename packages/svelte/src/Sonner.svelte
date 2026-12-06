<script lang="ts">
  import Toaster from "./Toaster.svelte"
  import type { ToasterProps } from "./types.ts"

  let props: ToasterProps = $props()
</script>

<Toaster {...props} />
