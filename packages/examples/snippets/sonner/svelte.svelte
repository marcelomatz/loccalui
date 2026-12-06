<script lang="ts">
  import { Button, Toaster, toast } from "@loccal/svelte"
</script>

<Toaster position="bottom-right" />
<Button variant="outline" onclick={() => toast.success("Alteracoes salvas", { description: "Projeto atualizado." })}>Salvar</Button>
