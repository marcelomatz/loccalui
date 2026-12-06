<script lang="ts">
  import { AiPanel, AiPanelHeader, AiPanelMessage, AiPanelMessages } from "@loccal/svelte"
</script>

<AiPanel>
  <AiPanelHeader>Assistente</AiPanelHeader>
  <AiPanelMessages>
    <AiPanelMessage state="user">Liste os arquivos</AiPanelMessage>
    <AiPanelMessage state="assistant">Encontrei 3 arquivos.</AiPanelMessage>
  </AiPanelMessages>
</AiPanel>
