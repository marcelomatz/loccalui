import { Badge } from "@/components/ui/badge"
import { statusLabels, type ComponentStatus } from "@/lib/component-status"

const variant = { stable: "secondary", beta: "outline", experimental: "outline" } as const

/** Status do componente (estavel, beta, experimental) para paginas do site e do registro. */
export function StatusBadge({ status }: { status: ComponentStatus }) {
  return <Badge variant={variant[status]}>{statusLabels[status].pt}</Badge>
}
