import type { ReactNode } from "react"
import "@loccal/ui/wc/styles.css"

export const metadata = { title: "Loccal UI com Next" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
