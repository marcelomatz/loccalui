<script lang="ts">
  import { Dialog } from "../src/index.ts"
  let { open = $bindable(false), locale, labels }: { open?: boolean; locale?: "pt-BR" | "en-US" | "es-ES"; labels?: { close: string } } = $props()
</script>

<button id="outside">fora</button>
<Dialog bind:open title="Titulo" description="Desc" {locale} {labels}>
  {#snippet trigger(p)}<button id="trg" {...p}>Abrir</button>{/snippet}
  <input id="first" />
  {#snippet footer()}<button id="save">Salvar</button>{/snippet}
</Dialog>
