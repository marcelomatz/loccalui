<script lang="ts">
  import { Resizable } from "@loccal/svelte"
</script>

{#snippet lateral()}Lateral{/snippet}
{#snippet conteudo()}Conteudo{/snippet}
<Resizable panels={[lateral, conteudo]} defaultSizes={[30, 70]} />
