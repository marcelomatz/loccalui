<script setup lang="ts">
import { DesktopShell, DesktopShellBody, DesktopShellRibbon, DesktopShellStatusbar, DesktopShellTitlebar } from "@loccal/vue"
</script>

<template>
  <DesktopShell style="height: 10rem">
    <DesktopShellTitlebar>Meu app</DesktopShellTitlebar>
    <DesktopShellRibbon>Arquivo  Editar</DesktopShellRibbon>
    <DesktopShellBody>Corpo</DesktopShellBody>
    <DesktopShellStatusbar>pronto</DesktopShellStatusbar>
  </DesktopShell>
</template>
