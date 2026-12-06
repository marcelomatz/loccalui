<script setup lang="ts">
import { AppShell, AppShellContent, AppShellSidebar, AppShellTopbar } from "@loccal/vue"
</script>

<template>
  <AppShell style="height: 10rem">
    <AppShellSidebar>Menu</AppShellSidebar>
    <AppShellTopbar>Painel</AppShellTopbar>
    <AppShellContent>Conteudo</AppShellContent>
  </AppShell>
</template>
