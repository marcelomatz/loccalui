<script lang="ts">
  import { Menubar } from "@loccal/svelte"
  const menus = [{ label: "Arquivo", items: [{ label: "Novo", value: "novo" }, { label: "Abrir", value: "abrir" }] }, { label: "Editar", items: [{ label: "Copiar", value: "copiar" }] }]
</script>

<Menubar {menus} />
