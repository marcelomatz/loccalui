<script lang="ts">
  import { Button, Dialog } from "@loccal/svelte"
</script>

<Dialog title="Confirmar" description="Foco preso no dialogo; ESC fecha e devolve o foco.">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Abrir</Button>{/snippet}
  <input placeholder="Primeiro campo" />
</Dialog>
