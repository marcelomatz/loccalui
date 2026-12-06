<script setup lang="ts">
import { ref } from "vue"
import { Button, Dialog, Select, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger, TerminalTabs } from "@loccal/vue"
import { LOCALES, setLocale } from "@loccal/core"
import { initialTabs, shells, statusItems } from "../demo-data.ts"

const tabs = ref(initialTabs)
const active = ref("1")
const shell = ref<string>()
</script>

<template>
  <h1>Loccal UI com Vue</h1>
  <div class="demo-row locale"><button v-for="l in LOCALES" :key="l.id" @click="setLocale(l.id)">{{ l.short }}</button></div>
  <h2>Button</h2>
  <div class="demo-row">
    <Button>Padrao</Button><Button variant="outline">Outline</Button><Button variant="destructive" size="sm">Excluir</Button><Button loading>Salvando</Button>
  </div>
  <h2>Dialog</h2>
  <Dialog title="Titulo do dialogo" description="Foco preso, ESC fecha.">
    <template #trigger="p"><Button variant="outline" v-bind="p">Abrir dialogo</Button></template>
    <input placeholder="Primeiro campo" />
  </Dialog>
  <h2>Select</h2>
  <Select v-model="shell" :options="shells" placeholder="Shell" />
  <h2>Tabs</h2>
  <Tabs default-value="a">
    <TabsList><TabsTrigger value="a">Geral</TabsTrigger><TabsTrigger value="b">Aparencia</TabsTrigger><TabsTrigger value="c" disabled>Avancado</TabsTrigger></TabsList>
    <TabsContent value="a">Painel geral</TabsContent><TabsContent value="b">Painel de aparencia</TabsContent><TabsContent value="c">Painel avancado</TabsContent>
  </Tabs>
  <h2>TerminalTabs + StatusBar</h2>
  <div class="demo-frame">
    <TerminalTabs
      :tabs="tabs" :active-id="active"
      @select="active = $event" @close="tabs = tabs.filter((t) => t.id !== $event)" @reorder="tabs = $event"
      @rename="tabs = tabs.map((t) => (t.id === $event.id ? { ...t, title: $event.title } : t))"
      @new="tabs = [...tabs, { id: String(Date.now()), title: 'novo' }]"
    />
    <StatusBar :items="statusItems" />
  </div>
</template>
