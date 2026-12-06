<script lang="ts">
  import { Button, Drawer } from "@loccal/svelte"
</script>

<Drawer side="bottom" title="Detalhes" description="Gaveta inferior com o mesmo foco e teclado.">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Abrir</Button>{/snippet}
  <input placeholder="Primeiro campo" />
</Drawer>
