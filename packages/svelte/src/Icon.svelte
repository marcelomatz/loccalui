<script lang="ts">
  import { loccalIcon, type PocIconName } from "@loccal/core"
  let { name, size = 16 }: { name: PocIconName; size?: number } = $props()
</script>

<!-- SVG constante gerado pelo core; nao recebe entrada do usuario. -->
<span data-part="icon" aria-hidden="true">{@html loccalIcon(name, size)}</span>
