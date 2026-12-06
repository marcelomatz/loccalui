// Catalogo dos modelos copiaveis (components/templates/*.tsx). O codigo exibido e copiado e o proprio arquivo.
export type TemplateGroup = "website" | "cloud" | "desktop"

export type TemplateEntry = {
  slug: string
  name: string
  group: TemplateGroup
  description: string
  /** Nome do arquivo em components/templates (sem extensao). */
  file: string
  /** Exibe alternancia desktop/mobile na pagina do modelo. */
  mobile: boolean
  tags: string[]
}

export const templateGroups: { id: TemplateGroup; title: string; description: string }[] = [
  { id: "website", title: "Websites", description: "Páginas públicas: landing, blog, documentação, portfólio e loja." },
  { id: "cloud", title: "Apps cloud", description: "Aplicações web autenticadas com sidebar, tabelas e gráficos." },
  { id: "desktop", title: "Apps desktop", description: "Janelas Wails para Windows e Linux com TitleBar, Ribbon e StatusBar." },
]

export const templates: TemplateEntry[] = [
  { slug: "landing", name: "Landing page", group: "website", file: "landing", mobile: true, description: "Página de produto com hero, recursos, depoimentos, preços, perguntas e chamada final.", tags: ["Hero", "Pricing", "FAQ"] },
  { slug: "blog", name: "Blog", group: "website", file: "blog", mobile: true, description: "Listagem de artigos com filtro por tema, busca e paginação.", tags: ["Tabs", "Pagination"] },
  { slug: "documentacao", name: "Documentação", group: "website", file: "docs-site", mobile: true, description: "Site de documentação com navegação, artigo e índice da página.", tags: ["Docs Layout", "Sidebar"] },
  { slug: "portfolio", name: "Portfólio", group: "website", file: "portfolio", mobile: true, description: "Apresentação pessoal com projetos, trajetória em linha do tempo e contato.", tags: ["Timeline", "Field"] },
  { slug: "loja", name: "E-commerce simples", group: "website", file: "store", mobile: true, description: "Vitrine com filtro por categoria e carrinho em gaveta lateral.", tags: ["Sheet", "Toggle"] },
  { slug: "dashboard-saas", name: "Dashboard SaaS", group: "cloud", file: "saas-dashboard", mobile: true, description: "Painel com métricas, gráfico por período e tabela de faturas.", tags: ["App Shell", "Chart"] },
  { slug: "admin", name: "Painel administrativo", group: "cloud", file: "admin-panel", mobile: true, description: "Gestão de usuários com busca, filtro, seleção múltipla e edição em gaveta.", tags: ["Data Table", "Sheet"] },
  { slug: "crm", name: "CRM", group: "cloud", file: "crm", mobile: true, description: "Lista de contatos com detalhes, atividade em linha do tempo e notas.", tags: ["Tabs", "Timeline"] },
  { slug: "kanban", name: "Kanban", group: "cloud", file: "kanban", mobile: true, description: "Quadro de tarefas em colunas com rolagem horizontal intencional.", tags: ["Scrollable", "Badge"] },
  { slug: "analitico", name: "Analytics", group: "cloud", file: "analytics", mobile: true, description: "Métricas, gráfico de barras ou linhas e distribuição por origem.", tags: ["Chart", "Progress"] },
  { slug: "terminal-ide", name: "Terminal e IDE", group: "desktop", file: "terminal-ide", mobile: false, description: "Explorador, editor e terminal em painéis redimensionáveis.", tags: ["Resizable", "File Tree"] },
  { slug: "gerenciador-arquivos", name: "Gerenciador de arquivos", group: "desktop", file: "file-manager", mobile: false, description: "Locais, tabela densa com seleção múltipla e menu de contexto.", tags: ["Data Table", "Context Menu"] },
  { slug: "cliente-api", name: "Cliente de API", group: "desktop", file: "api-client", mobile: false, description: "Coleção de requisições, editor de corpo e painel de resposta.", tags: ["Tabs", "Select"] },
  { slug: "chat-ia-local", name: "Chat de IA local", group: "desktop", file: "local-ai-chat", mobile: false, description: "Conversas com modelo local, blocos de comando e seleção de modelo.", tags: ["AI Panel"] },
]

export function getTemplate(slug: string) {
  return templates.find((t) => t.slug === slug)
}

/** Modulos importados por um modelo: componentes do Loccal UI e dependencias externas. */
export function analyzeImports(source: string) {
  const mods = [...source.matchAll(/from "([^"]+)"/g)].map((m) => m[1])
  return {
    ui: mods.filter((m) => m.startsWith("@/components/ui/")),
    blocks: mods.filter((m) => m.startsWith("@/components/blocks/")),
    other: mods.filter((m) => !m.startsWith("@/") && m !== "react"),
    unknown: mods.filter((m) => m.startsWith("@/") && !m.startsWith("@/components/ui/") && !m.startsWith("@/components/blocks/") && m !== "@/lib/utils"),
  }
}
