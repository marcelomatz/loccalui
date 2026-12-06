"use client"

import * as React from "react"
import { Container } from "@/components/blocks/container"
import { SiteFooter } from "@/components/blocks/site-footer"
import { SiteHeader } from "@/components/blocks/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BoxIcon, ArchiveIcon, TrashIcon } from "@/components/ui/icons"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Product = { id: string; name: string; price: number; category: string; stock: number }

const products: Product[] = [
  { id: "p1", name: "Caneca de cerâmica", price: 49.9, category: "Casa", stock: 12 },
  { id: "p2", name: "Caderno pontilhado", price: 36, category: "Papelaria", stock: 30 },
  { id: "p3", name: "Garrafa térmica", price: 89.9, category: "Casa", stock: 4 },
  { id: "p4", name: "Caneta fina (kit 3)", price: 24.5, category: "Papelaria", stock: 0 },
  { id: "p5", name: "Mochila urbana", price: 219, category: "Acessórios", stock: 7 },
  { id: "p6", name: "Porta-cartões", price: 59, category: "Acessórios", stock: 15 },
]

const money = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

export default function StoreTemplate() {
  const [category, setCategory] = React.useState("Todos")
  const [cart, setCart] = React.useState<Record<string, number>>({})
  const items = products.filter((p) => category === "Todos" || p.category === category)
  const lines = products.filter((p) => cart[p.id])
  const count = lines.reduce((n, p) => n + cart[p.id], 0)
  const total = lines.reduce((n, p) => n + cart[p.id] * p.price, 0)
  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
  const remove = (id: string) => setCart(({ [id]: _drop, ...rest }) => rest)
  const brand = <span className="text-sm font-semibold tracking-tight">Armazém</span>
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <SiteHeader
        brand={brand}
        actions={
          <Sheet>
            <SheetTrigger render={<Button variant="outline" size="sm" aria-label="Abrir carrinho" />}>
              <ArchiveIcon />
              <span className="tabular">{count}</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader><SheetTitle>Carrinho</SheetTitle></SheetHeader>
              <ul className="flex flex-1 flex-col gap-3 overflow-y-auto px-4">
                {lines.length === 0 ? <li className="text-sm text-muted-foreground">Seu carrinho está vazio.</li> : null}
                {lines.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 text-sm">
                    <span className="min-w-0 flex-1 truncate">{cart[p.id]} x {p.name}</span>
                    <span className="tabular">{money(cart[p.id] * p.price)}</span>
                    <Button variant="ghost" size="icon-xs" aria-label={`Remover ${p.name}`} onClick={() => remove(p.id)}><TrashIcon /></Button>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t p-4 text-sm font-medium"><span>Total</span><span className="tabular">{money(total)}</span></div>
              <div className="px-4 pb-4"><Button className="w-full" disabled={count === 0}>Finalizar compra</Button></div>
            </SheetContent>
          </Sheet>
        }
        size="lg"
      />
      <main>
        <Container size="lg" className="flex flex-col gap-6 py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><h1 className="text-2xl font-semibold tracking-tight">Produtos</h1><p className="text-sm text-muted-foreground">Frete grátis acima de R$ 150,00.</p></div>
            <ToggleGroup value={[category]} onValueChange={(v) => v[0] && setCategory(v[0])} className="max-w-full overflow-x-auto no-scrollbar">
              {["Todos", "Casa", "Papelaria", "Acessórios"].map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
            </ToggleGroup>
          </div>
          <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <li key={p.id} className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-4 shadow-surface">
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-muted text-muted-foreground"><BoxIcon className="size-8" /></div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="min-w-0 text-sm font-medium">{p.name}</h2>
                  {p.stock === 0 ? <Badge variant="destructive">Esgotado</Badge> : p.stock < 5 ? <Badge variant="secondary">Últimas {p.stock}</Badge> : null}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold tabular">{money(p.price)}</span>
                  <Button size="sm" disabled={p.stock === 0} onClick={() => add(p.id)}>Adicionar</Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <SiteFooter brand={brand} legal="Armazém. Pagamento seguro." size="lg" />
    </div>
  )
}
