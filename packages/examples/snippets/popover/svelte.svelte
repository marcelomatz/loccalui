<script lang="ts">
  import { Button, Popover } from "@loccal/svelte"
</script>

<Popover side="bottom">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Detalhes</Button>{/snippet}
  <p>Conteudo do popover.</p>
  <input placeholder="Primeiro campo" />
</Popover>
