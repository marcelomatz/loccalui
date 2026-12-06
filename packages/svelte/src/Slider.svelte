<script lang="ts">
  import { getStaticProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"

  let { value = $bindable(), invalid = false, ...rest }: { value?: number; invalid?: boolean; [k: string]: unknown } = $props()
</script>

<input {...rest} {...toAttrs(getStaticProps("slider", { invalid }))} bind:value />
