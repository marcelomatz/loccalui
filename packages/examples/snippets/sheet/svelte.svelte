<script lang="ts">
  import { Button, Sheet } from "@loccal/svelte"
</script>

<Sheet side="left" title="Filtros" description="Painel lateral: foco preso e ESC fecha.">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Abrir</Button>{/snippet}
  <input placeholder="Primeiro campo" />
</Sheet>
