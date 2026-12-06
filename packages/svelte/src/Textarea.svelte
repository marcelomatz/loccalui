<script lang="ts">
  import { getStaticProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"

  let { value = $bindable(), invalid = false, ...rest }: { value?: string; invalid?: boolean; [k: string]: unknown } = $props()
</script>

<textarea {...rest} {...toAttrs(getStaticProps("textarea", { invalid }))} bind:value></textarea>
