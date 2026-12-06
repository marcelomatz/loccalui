import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Tabela compacta de tokens: nome, valor e nota. */
export function TokenTable({ rows, head = ["Token", "Valor", "Uso"] }: { rows: (string | ReactNode)[][]; head?: string[] }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-card shadow-surface">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b text-xs text-muted-foreground">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-0">
              {r.map((c, j) => (
                <td key={j} className={cn("px-4 py-2 align-top", j === 0 && "font-mono text-xs", j === 1 && "font-mono text-xs tabular-nums text-muted-foreground")}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Swatch({ token, label, note }: { token: string; label: string; note?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-14 rounded-lg shadow-surface" style={{ background: `var(--${token})` }} />
      <code className="font-mono text-xs text-foreground">{label}</code>
      {note && <span className="text-xs text-muted-foreground">{note}</span>}
    </div>
  )
}

export function Callout({ title, children, tone = "info" }: { title: string; children: ReactNode; tone?: "info" | "warn" }) {
  return (
    <div role="note" className={cn("flex flex-col gap-1 rounded-xl bg-card p-4 text-sm shadow-surface", tone === "warn" ? "border-l-2 border-warning" : "border-l-2 border-brand")}>
      <strong className="font-medium">{title}</strong>
      <div className="leading-relaxed text-muted-foreground">{children}</div>
    </div>
  )
}

export function DoDont({ doText, dontText }: { doText: string; dontText: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl bg-card p-4 text-sm shadow-surface"><p className="mb-1 border-l-2 border-success pl-2 text-xs font-medium">Faça</p><p className="text-muted-foreground">{doText}</p></div>
      <div className="rounded-xl bg-card p-4 text-sm shadow-surface"><p className="mb-1 border-l-2 border-destructive pl-2 text-xs font-medium">Evite</p><p className="text-muted-foreground">{dontText}</p></div>
    </div>
  )
}
