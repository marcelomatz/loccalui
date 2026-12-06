<script lang="ts">
  import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@loccal/svelte"
</script>

<Accordion type="single" collapsible defaultValue={['a']}>
  <AccordionItem value="a">
    <AccordionTrigger>Instalação</AccordionTrigger>
    <AccordionContent>Rode npm install.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b">
    <AccordionTrigger>Uso</AccordionTrigger>
    <AccordionContent>Importe o componente.</AccordionContent>
  </AccordionItem>
</Accordion>
