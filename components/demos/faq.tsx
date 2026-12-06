"use client"

import { Faq } from "@/components/blocks/faq"

export default function FaqDemo() {
  return (
    <Faq
      items={[
        { question: "Funciona offline?", answer: "Sim. Nenhum componente depende de serviços externos." },
        { question: "Posso mudar a cor de destaque?", answer: "Sim, basta trocar o token de acento." },
        { question: "Há suporte a vários idiomas?", answer: "Todos os textos entram por props de labels." },
      ]}
    />
  )
}
