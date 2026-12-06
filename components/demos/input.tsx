"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" type="email" placeholder="voce@empresa.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="invalid">Chave da API</Label>
        <Input id="invalid" defaultValue="sk_live_••••" aria-invalid />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="disabled">Região</Label>
        <Input id="disabled" defaultValue="gru1 — São Paulo" disabled />
      </div>
    </div>
  )
}
