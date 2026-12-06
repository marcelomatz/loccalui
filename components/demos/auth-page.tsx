"use client"

import { AuthPage } from "@/components/blocks/auth-page"

export default function AuthPageDemo() {
  return (
    <div className="h-[28rem] w-full min-w-0 overflow-y-auto rounded-lg shadow-surface scrollbar-thin">
      <AuthPage brand={<span className="text-sm font-semibold">Acme</span>} aside={<p className="max-w-xs text-sm text-muted-foreground">Painel lateral com depoimento ou ilustração.</p>} />
    </div>
  )
}
