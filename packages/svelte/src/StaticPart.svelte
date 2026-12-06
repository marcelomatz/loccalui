<script lang="ts">
  import { getPartProps, STATIC_SPECS, type StaticSlug } from "@loccal/core"
  import { toAttrs } from "./reactive.svelte.ts"
  import type { StaticProps } from "./types.ts"

  let { slug, part, state, children, ...rest }: Pick<StaticProps, "children"> & { slug: StaticSlug; part: string; state?: string; [k: string]: unknown } = $props()
  const tag = $derived((STATIC_SPECS[slug] as { parts: Record<string, { tag: string }> }).parts[part]!.tag)
</script>

<svelte:element this={tag} {...rest} {...toAttrs(getPartProps(slug, part, { state }))}>{@render children?.()}</svelte:element>
