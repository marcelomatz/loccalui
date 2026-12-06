<script lang="ts">
  import { DesktopShell, DesktopShellBody, DesktopShellRibbon, DesktopShellStatusbar, DesktopShellTitlebar } from "@loccal/svelte"
</script>

<DesktopShell style="height: 10rem">
  <DesktopShellTitlebar>Meu app</DesktopShellTitlebar>
  <DesktopShellRibbon>Arquivo  Editar</DesktopShellRibbon>
  <DesktopShellBody>Corpo</DesktopShellBody>
  <DesktopShellStatusbar>pronto</DesktopShellStatusbar>
</DesktopShell>
