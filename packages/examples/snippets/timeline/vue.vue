<script setup lang="ts">
import { Timeline, TimelineContent, TimelineDescription, TimelineItem, TimelineMarker, TimelineTitle } from "@loccal/vue"
</script>

<template>
  <Timeline>
    <TimelineItem>
      <TimelineMarker></TimelineMarker>
      <TimelineContent><TimelineTitle>Build concluído</TimelineTitle><TimelineDescription>Sem erros.</TimelineDescription></TimelineContent>
    </TimelineItem>
  </Timeline>
</template>
