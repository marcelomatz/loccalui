<script lang="ts">
  import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Collapsible, CollapsibleContent, CollapsibleTrigger } from "../src/index.ts"
  let { seen = [] as string[][] }: { seen?: string[][] } = $props()
</script>

<Accordion type="single" defaultValue={["a"]} onValueChange={(v) => seen.push(v)}>
  <AccordionItem value="a"><AccordionTrigger>A</AccordionTrigger><AccordionContent>ca</AccordionContent></AccordionItem>
  <AccordionItem value="b"><AccordionTrigger>B</AccordionTrigger><AccordionContent>cb</AccordionContent></AccordionItem>
</Accordion>
<Collapsible><CollapsibleTrigger>T</CollapsibleTrigger><CollapsibleContent>x</CollapsibleContent></Collapsible>
