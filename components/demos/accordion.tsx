"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  { q: "Funciona com Wails v2 e v3?", a: "Sim. Os componentes são React puro; a moldura de janela usa as propriedades CSS --wails-draggable compatíveis com ambas as versões." },
  { q: "Posso usar sem Tailwind?", a: "A lib é construída sobre Tailwind v4 e tokens CSS. Os tokens funcionam em qualquer CSS, mas os componentes dependem das classes utilitárias." },
  { q: "Como troco o acento latão?", a: "Altere a variável --brand em globals.css. Todos os anéis de foco, gráficos e destaques seguem automaticamente." },
]

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={["0"]} className="w-full max-w-md">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={String(i)}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
