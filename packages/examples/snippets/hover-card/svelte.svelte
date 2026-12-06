<script lang="ts">
  import { HoverCard } from "@loccal/svelte"
</script>

<HoverCard  openDelay={200}>
  {#snippet trigger(p)}<a href="#" {...p}>@loccal</a>{/snippet}
  Biblioteca de componentes. Fica aberto com o ponteiro sobre o cartao.
</HoverCard>
