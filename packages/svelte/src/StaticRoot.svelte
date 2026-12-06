<script lang="ts">
  import { getPartProps, getStaticProps, progressIndicatorStyle, STATIC_SPECS, type StaticSlug } from "@loccal/core"
  import { toAttrs, useLocale } from "./reactive.svelte.ts"
  import type { StaticProps } from "./types.ts"

  let { slug, variant, size, orientation, decorative, value, max, labels, locale, htmlFor, children, ...rest }: StaticProps & { slug: StaticSlug } = $props()
  const loc = useLocale(() => locale)
  const tag = $derived(STATIC_SPECS[slug].tag)
  const attrs = $derived(toAttrs(getStaticProps(slug, { variant, size, orientation, decorative, value, max, labels, locale: loc.current })))
</script>

{#if slug === "progress"}
  <div {...rest} {...attrs}><div {...toAttrs(getPartProps("progress", "indicator"))} style={progressIndicatorStyle(value, max)}></div></div>
{:else}
  <svelte:element this={tag} {...rest} {...attrs} for={slug === "label" ? htmlFor : undefined}>{@render children?.()}</svelte:element>
{/if}
