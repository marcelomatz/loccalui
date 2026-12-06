"use client"

import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Progress value={68}>
        <ProgressLabel>Armazenamento</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={24}>
        <ProgressLabel>Baixando atualização</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}
