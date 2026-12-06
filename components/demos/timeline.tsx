"use client"

import { Timeline, TimelineDescription, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline"

export default function TimelineDemo() {
  return (
    <Timeline className="w-full max-w-sm">
      <TimelineItem tone="success">
        <TimelineTime dateTime="2026-04-12T14:32">12 abr · 14:32</TimelineTime>
        <TimelineTitle>Deploy em produção</TimelineTitle>
        <TimelineDescription>v2.4.0 publicada em gru1 e iad1 sem erros.</TimelineDescription>
      </TimelineItem>
      <TimelineItem tone="brand">
        <TimelineTime dateTime="2026-04-12T11:05">12 abr · 11:05</TimelineTime>
        <TimelineTitle>Revisão aprovada</TimelineTitle>
        <TimelineDescription>Ana aprovou o pull request #418.</TimelineDescription>
      </TimelineItem>
      <TimelineItem tone="destructive">
        <TimelineTime dateTime="2026-04-11T18:40">11 abr · 18:40</TimelineTime>
        <TimelineTitle>Build falhou</TimelineTitle>
        <TimelineDescription>Erro de tipo em components/ui/select.tsx.</TimelineDescription>
      </TimelineItem>
    </Timeline>
  )
}
