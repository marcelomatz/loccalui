"use client"

import { MoreHorizontalIcon } from "@/components/ui/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const invoices = [
  { id: "INV-2041", client: "Atelier Nord", status: "Pago", amount: 12480.0 },
  { id: "INV-2040", client: "Casa Ferro", status: "Pendente", amount: 3290.5 },
  { id: "INV-2039", client: "Lumen Labs", status: "Pago", amount: 8750.0 },
  { id: "INV-2038", client: "Orvalho Café", status: "Vencido", amount: 940.9 },
]

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })

const statusVariant = { Pago: "success", Pendente: "warning", Vencido: "destructive" } as const

export default function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card shadow-surface">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Fatura</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Valor</TableHead>
            <TableHead className="w-10"><span className="sr-only">Ações</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv.id}>
              <TableCell className="pl-4 font-mono text-xs text-muted-foreground">{inv.id}</TableCell>
              <TableCell className="font-medium">{inv.client}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[inv.status as keyof typeof statusVariant]}>{inv.status}</Badge>
              </TableCell>
              <TableCell className="text-right tabular">{currency.format(inv.amount)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon-sm" aria-label={`Ações para ${inv.id}`}>
                  <MoreHorizontalIcon />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
