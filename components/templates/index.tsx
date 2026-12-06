"use client"

import dynamic from "next/dynamic"
import type { ComponentType } from "react"

const loading = () => <div className="h-full min-h-40 w-full animate-pulse bg-muted/40" />

/** Mapa nome-do-arquivo -> componente do modelo (carregamento sob demanda). */
export const templateComponents: Record<string, ComponentType> = {
  "landing": dynamic(() => import("./landing"), { loading }),
  "blog": dynamic(() => import("./blog"), { loading }),
  "docs-site": dynamic(() => import("./docs-site"), { loading }),
  "portfolio": dynamic(() => import("./portfolio"), { loading }),
  "store": dynamic(() => import("./store"), { loading }),
  "saas-dashboard": dynamic(() => import("./saas-dashboard"), { loading }),
  "admin-panel": dynamic(() => import("./admin-panel"), { loading }),
  "crm": dynamic(() => import("./crm"), { loading }),
  "kanban": dynamic(() => import("./kanban"), { loading }),
  "analytics": dynamic(() => import("./analytics"), { loading }),
  "terminal-ide": dynamic(() => import("./terminal-ide"), { loading }),
  "file-manager": dynamic(() => import("./file-manager"), { loading }),
  "api-client": dynamic(() => import("./api-client"), { loading }),
  "local-ai-chat": dynamic(() => import("./local-ai-chat"), { loading }),
}
