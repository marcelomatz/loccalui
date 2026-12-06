<script setup lang="ts">
import { SettingsLayout, SettingsLayoutContent, SettingsLayoutDescription, SettingsLayoutNav, SettingsLayoutSection, SettingsLayoutTitle } from "@loccal/vue"
</script>

<template>
  <SettingsLayout>
    <SettingsLayoutNav>Geral</SettingsLayoutNav>
    <SettingsLayoutContent>
      <SettingsLayoutSection><SettingsLayoutTitle>Aparência</SettingsLayoutTitle><SettingsLayoutDescription>Tema e densidade.</SettingsLayoutDescription></SettingsLayoutSection>
    </SettingsLayoutContent>
  </SettingsLayout>
</template>
