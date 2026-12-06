<script lang="ts">
  import { getPartProps } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"

  let { src, alt = "" }: { src?: string; alt?: string } = $props()
  let failed = $state(false)
</script>

<img {...toAttrs(getPartProps("avatar", "image"))} {src} {alt} hidden={failed || !src} onerror={() => (failed = true)} onload={() => (failed = false)} />
