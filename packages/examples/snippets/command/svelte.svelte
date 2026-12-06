<script lang="ts">
  import { Command } from "@loccal/svelte"
  const items = [{ id: "open", label: "Abrir arquivo", group: "Arquivo" }, { id: "save", label: "Salvar tudo", group: "Arquivo" }, { id: "theme", label: "Alternar tema" }]
</script>

<Command {items} aria-label="Comandos" placeholder="Buscar comando" />
