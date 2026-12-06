<script lang="ts">
  import { ContextMenu } from "@loccal/svelte"
  const items = [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }, { label: "Sair", value: "sair", destructive: true }]
</script>

<ContextMenu {items}>
  {#snippet trigger(p)}<div {...p} tabindex="0" style="padding: 2rem; border: 1px dashed currentColor">Clique com o botao direito aqui</div>{/snippet}
</ContextMenu>
