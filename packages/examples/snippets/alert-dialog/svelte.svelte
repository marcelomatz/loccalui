<script lang="ts">
  import { Button, AlertDialog } from "@loccal/svelte"
</script>

<AlertDialog title="Excluir sessão?" description="Esta ação não pode ser desfeita.">
  {#snippet trigger(p)}<Button variant="outline" {...p}>Abrir</Button>{/snippet}
  <input placeholder="Primeiro campo" />
</AlertDialog>
