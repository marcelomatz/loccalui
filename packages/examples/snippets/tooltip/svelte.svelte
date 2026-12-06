<script lang="ts">
  import { Button, Tooltip } from "@loccal/svelte"
</script>

<Tooltip>
  {#snippet trigger(p)}<Button variant="outline" {...p}>Salvar</Button>{/snippet}
  Salvar arquivo
</Tooltip>
