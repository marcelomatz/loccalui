"use client"

import { CommandBlock } from "@/components/ui/command-block"

export default function CommandBlockDemo() {
  const noop = () => {}
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <CommandBlock command="Get-NetTCPConnection -LocalPort 4200 | Select-Object OwningProcess" explanation="Mostra o PID que usa a porta 4200." onInsert={noop} onRun={noop} />
      <CommandBlock command="sudo systemctl restart nginx" onInsert={noop} onRun={noop} />
      <CommandBlock command="git push --force origin main" explanation="Reescreve o histórico remoto." onInsert={noop} onRun={noop} />
    </div>
  )
}
