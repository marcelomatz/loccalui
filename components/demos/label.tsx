"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function LabelDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-demo-host">Host do servidor</Label>
        <Input id="label-demo-host" placeholder="localhost" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="label-demo-tls" defaultChecked />
        <Label htmlFor="label-demo-tls">Usar TLS</Label>
      </div>
    </div>
  )
}
