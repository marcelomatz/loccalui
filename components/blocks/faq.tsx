import * as React from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

type FaqItem = { question: string; answer: React.ReactNode }

/** Perguntas frequentes em acordeao. */
function Faq({ items, className }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <Accordion data-slot="faq" className={cn("mx-auto w-full max-w-3xl", className)}>
      {items.map((item, i) => (
        <AccordionItem key={item.question} value={`faq-${i}`}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export { Faq }
export type { FaqItem }
