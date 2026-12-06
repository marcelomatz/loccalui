<script lang="ts">
  import { ModelList, ModelListItem, ModelListMeta, ModelListName } from "@loccal/svelte"
</script>

<ModelList>
  <ModelListItem state="selected"><ModelListName>llama3</ModelListName><ModelListMeta>4,7 GB</ModelListMeta></ModelListItem>
  <ModelListItem state="available"><ModelListName>mistral</ModelListName><ModelListMeta>4,1 GB</ModelListMeta></ModelListItem>
</ModelList>
