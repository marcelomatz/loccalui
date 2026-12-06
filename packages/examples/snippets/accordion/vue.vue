<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@loccal/vue"
</script>

<template>
  <Accordion type="single" collapsible :default-value="['a']">
    <AccordionItem value="a">
      <AccordionTrigger>Instalação</AccordionTrigger>
      <AccordionContent>Rode npm install.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>Uso</AccordionTrigger>
      <AccordionContent>Importe o componente.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
