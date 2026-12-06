<!-- GERADO por packages/tools/gen-static.mjs a partir de STATIC_SPECS. Nao edite a mao. -->
<script lang="ts">
  import StaticPart from "./StaticPart.svelte"
  import type { StaticProps } from "./types.ts"

  let { children, ...rest }: Pick<StaticProps, "children"> & { [k: string]: unknown } = $props()
</script>

<StaticPart slug="settings-layout" part="description" {children} {...rest} />
