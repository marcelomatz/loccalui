<script setup lang="ts">
import { LogPanel, LogPanelLevel, LogPanelLine, LogPanelLines, LogPanelMessage, LogPanelTime } from "@loccal/vue"
</script>

<template>
  <LogPanel>
    <LogPanelLines>
      <LogPanelLine state="info"><LogPanelTime>12:00:01</LogPanelTime><LogPanelLevel>INF</LogPanelLevel><LogPanelMessage>servidor iniciado</LogPanelMessage></LogPanelLine>
      <LogPanelLine state="error"><LogPanelTime>12:00:02</LogPanelTime><LogPanelLevel>ERR</LogPanelLevel><LogPanelMessage>falha ao conectar</LogPanelMessage></LogPanelLine>
    </LogPanelLines>
  </LogPanel>
</template>
