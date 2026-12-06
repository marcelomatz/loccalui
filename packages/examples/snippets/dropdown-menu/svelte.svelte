<script lang="ts">
  import { Button, DropdownMenu } from "@loccal/svelte"
  const items = [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }, { label: "Sair", value: "sair", destructive: true }]
</script>

<DropdownMenu {items}>
  {#snippet trigger(p)}<Button variant="outline" {...p}>Acoes</Button>{/snippet}
</DropdownMenu>
