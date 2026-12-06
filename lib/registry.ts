export type Category =
  | "Ações"
  | "Formulários"
  | "Exibição de dados"
  | "Feedback"
  | "Navegação"
  | "Overlays"
  | "Layout"
  | "Desktop"
  | "Terminal"
  | "IA"
  | "Blocos"

export type RegistryEntry = {
  slug: string
  name: string
  category: Category
  description: string
  origin: "base" | "loccal"
  desktop?: boolean
  /** Caminho do codigo-fonte quando nao e components/ui/<slug>.tsx. */
  source?: string
}

export const categories: Category[] = [
  "Ações",
  "Formulários",
  "Exibição de dados",
  "Feedback",
  "Navegação",
  "Overlays",
  "Layout",
  "Desktop",
  "Terminal",
  "IA",
  "Blocos",
]

export const registry: RegistryEntry[] = [
  { slug: "button", name: "Button", category: "Ações", origin: "base", description: "Ação primária com variantes, tamanhos, ícones e estados de carregamento." },
  { slug: "button-group", name: "Button Group", category: "Ações", origin: "base", description: "Agrupa ações relacionadas em uma superfície contínua, estilo toolbar." },
  { slug: "toggle-group", name: "Segmented Control", category: "Ações", origin: "base", description: "Alternância exclusiva ou múltipla entre opções." },
  { slug: "toggle", name: "Toggle", category: "Ações", origin: "base", description: "Botão de alternância com estado pressionado, para negrito, itálico e filtros." },
  { slug: "kbd", name: "Kbd", category: "Ações", origin: "base", description: "Representa atalhos de teclado com a tipografia mono da lib." },
  { slug: "split-button", name: "Split Button", category: "Ações", origin: "loccal", desktop: true, description: "Ação primária com menu de alternativas acoplado, como Executar e Executar como administrador." },

  { slug: "field", name: "Field", category: "Formulários", origin: "base", description: "Estrutura de formulário com label, descrição, erro e agrupamento." },
  { slug: "label", name: "Label", category: "Formulários", origin: "base", description: "Rótulo associado a um controle, com clique que foca o campo." },
  { slug: "input", name: "Input", category: "Formulários", origin: "base", description: "Campo de texto com estados de foco, erro e desabilitado." },
  { slug: "input-group", name: "Input Group", category: "Formulários", origin: "base", description: "Inputs com prefixos, sufixos, ícones e botões embutidos." },
  { slug: "textarea", name: "Textarea", category: "Formulários", origin: "base", description: "Texto multilinha com contador e redimensionamento automático." },
  { slug: "select", name: "Select", category: "Formulários", origin: "base", description: "Seleção acessível com grupos, separadores e rolagem." },
  { slug: "checkbox", name: "Checkbox", category: "Formulários", origin: "base", description: "Marcação binária com suporte a descrição e estado indeterminado." },
  { slug: "radio-group", name: "Radio Group", category: "Formulários", origin: "base", description: "Escolha única entre opções, inclusive em formato de cartão." },
  { slug: "switch", name: "Switch", category: "Formulários", origin: "base", description: "Liga/desliga imediato para preferências e configurações." },
  { slug: "slider", name: "Slider", category: "Formulários", origin: "base", description: "Ajuste contínuo de valores únicos ou intervalos." },
  { slug: "input-otp", name: "Input OTP", category: "Formulários", origin: "base", description: "Código de verificação com slots separados e colagem inteligente." },
  { slug: "number-field", name: "Number Field", category: "Formulários", origin: "loccal", desktop: true, description: "Campo numérico denso com botões, teclado (setas, Shift, Home e End), unidade e vírgula decimal." },
  { slug: "calendar", name: "Calendar", category: "Formulários", origin: "base", description: "Seleção de datas com localização pt-BR e intervalos." },
  { slug: "dropzone", name: "Dropzone", category: "Formulários", origin: "loccal", description: "Upload por arraste com lista de arquivos e validação de tamanho." },

  { slug: "table", name: "Table", category: "Exibição de dados", origin: "base", description: "Tabela densa com números tabulares, status e ações por linha." },
  { slug: "chart", name: "Chart", category: "Exibição de dados", origin: "base", description: "Gráficos com tokens do tema e tooltips refinados." },
  { slug: "stat", name: "Stat", category: "Exibição de dados", origin: "loccal", description: "Métrica com variação percentual, ideal para dashboards." },
  { slug: "badge", name: "Badge", category: "Exibição de dados", origin: "base", description: "Rótulos compactos de status, categoria e contagem." },
  { slug: "avatar", name: "Avatar", category: "Exibição de dados", origin: "base", description: "Identidade de usuários com fallback, grupos e indicadores." },
  { slug: "tree-view", name: "Tree View", category: "Exibição de dados", origin: "loccal", desktop: true, description: "Hierarquia navegável por teclado, como o explorador de arquivos." },
  { slug: "data-table", name: "Data Table", category: "Exibição de dados", origin: "loccal", desktop: true, description: "Tabela densa de 28px por linha com cabeçalho fixo, ordenação, seleção múltipla e navegação por teclado." },
  { slug: "timeline", name: "Timeline", category: "Exibição de dados", origin: "loccal", description: "Sequência cronológica de eventos, deploys e atividades." },
  { slug: "accordion", name: "Accordion", category: "Exibição de dados", origin: "base", description: "Seções colapsáveis para FAQs e conteúdo progressivo." },

  { slug: "alert", name: "Alert", category: "Feedback", origin: "base", description: "Mensagens contextuais inline com ícone e ação." },
  { slug: "sonner", name: "Toast", category: "Feedback", origin: "base", description: "Notificações empilháveis com ações, promessas e estados." },
  { slug: "progress", name: "Progress", category: "Feedback", origin: "base", description: "Progresso determinado com rótulo e valor." },
  { slug: "spinner", name: "Spinner", category: "Feedback", origin: "base", description: "Indicador de carregamento para ações e áreas." },
  { slug: "skeleton", name: "Skeleton", category: "Feedback", origin: "base", description: "Placeholder com geometria reservada para CLS zero." },
  { slug: "empty", name: "Empty State", category: "Feedback", origin: "base", description: "Estados vazios com mídia, mensagem e próxima ação." },
  { slug: "stepper", name: "Stepper", category: "Feedback", origin: "loccal", description: "Progresso em etapas para onboarding e fluxos longos." },

  { slug: "tabs", name: "Tabs", category: "Navegação", origin: "base", description: "Alternância de visões com variantes preenchida e em linha." },
  { slug: "breadcrumb", name: "Breadcrumb", category: "Navegação", origin: "base", description: "Trilha hierárquica com reticências e menus." },
  { slug: "pagination", name: "Pagination", category: "Navegação", origin: "base", description: "Navegação entre páginas de resultados." },
  { slug: "navigation-menu", name: "Navigation Menu", category: "Navegação", origin: "base", description: "Navegação de site com submenus de conteúdo rico e foco por teclado." },
  { slug: "command", name: "Command Palette", category: "Navegação", origin: "base", desktop: true, description: "Paleta ⌘K com busca, grupos e atalhos — essencial no desktop." },
  { slug: "menubar", name: "Menubar", category: "Navegação", origin: "base", desktop: true, description: "Barra de menus nativa para apps desktop sem moldura." },

  { slug: "dialog", name: "Dialog", category: "Overlays", origin: "base", description: "Janela modal com foco preso e fechamento por Esc." },
  { slug: "alert-dialog", name: "Alert Dialog", category: "Overlays", origin: "base", description: "Confirmação destrutiva que exige resposta explícita." },
  { slug: "sheet", name: "Sheet", category: "Overlays", origin: "base", description: "Painel lateral para detalhes, filtros e edição." },
  { slug: "drawer", name: "Drawer", category: "Overlays", origin: "base", description: "Gaveta inferior com gesto de arrastar, ideal para mobile." },
  { slug: "popover", name: "Popover", category: "Overlays", origin: "base", description: "Conteúdo flutuante ancorado a um gatilho." },
  { slug: "dropdown-menu", name: "Dropdown Menu", category: "Overlays", origin: "base", description: "Menu de ações com submenus, checkboxes e atalhos." },
  { slug: "context-menu", name: "Context Menu", category: "Overlays", origin: "base", desktop: true, description: "Menu do botão direito, indispensável em apps desktop." },
  { slug: "tooltip", name: "Tooltip", category: "Overlays", origin: "base", description: "Dica contextual com atraso compartilhado entre gatilhos." },
  { slug: "hover-card", name: "Hover Card", category: "Overlays", origin: "base", description: "Prévia rica ao passar o mouse sobre um link." },

  { slug: "card", name: "Card", category: "Layout", origin: "base", description: "Superfície com acabamento especular de 1px e seções." },
  { slug: "resizable", name: "Resizable", category: "Layout", origin: "base", desktop: true, description: "Painéis redimensionáveis para layouts de IDE e editores." },
  { slug: "scroll-area", name: "Scroll Area", category: "Layout", origin: "base", description: "Rolagem com barras discretas e consistentes entre plataformas." },
  { slug: "collapsible", name: "Collapsible", category: "Layout", origin: "base", description: "Mostra e oculta conteúdo secundário." },
  { slug: "separator", name: "Separator", category: "Layout", origin: "base", description: "Divisória horizontal ou vertical de 1px, semântica para leitores de tela." },

  { slug: "window-frame", name: "Window Frame", category: "Desktop", origin: "loccal", desktop: true, description: "Janela sem moldura com title bar arrastável para Wails (macOS e Windows)." },
  { slug: "status-bar", name: "Status Bar", category: "Desktop", origin: "loccal", desktop: true, description: "Barra de status inferior com indicadores, estilo IDE." },
  { slug: "terminal-view", name: "Terminal View", category: "Terminal", origin: "loccal", desktop: true, description: "Terminal xterm.js com WebGL, busca, links, copiar/colar inteligentes e transporte desacoplado do backend." },
  { slug: "terminal-tabs", name: "Terminal Tabs", category: "Terminal", origin: "loccal", desktop: true, description: "Abas de sessão com estado do processo, renomear, reordenar por arraste e navegação por teclado." },
  { slug: "pane-tree", name: "Pane Tree", category: "Terminal", origin: "loccal", desktop: true, description: "Árvore recursiva de painéis divididos, com divisor arrastável e acessível por teclado." },
  { slug: "shell-picker", name: "Shell Picker", category: "Terminal", origin: "loccal", desktop: true, description: "Seletor de shell com rótulos amigáveis para pwsh, Git Bash, WSL, cmd e outros." },
  { slug: "history-palette", name: "History Palette", category: "Terminal", origin: "loccal", desktop: true, description: "Paleta de histórico de comandos: Enter insere no prompt, Ctrl+Enter executa." },
  { slug: "file-tree", name: "File Tree", category: "Terminal", origin: "loccal", desktop: true, description: "Explorador de arquivos com carga preguiçosa, ícones por tipo e status do git." },
  { slug: "file-type-icon", name: "File Type Icon", category: "Terminal", origin: "loccal", desktop: true, description: "Ícone de arquivo por linguagem e formato (HTML, CSS, JS, TS, Go, Rust, C, C++, Python e dezenas de outros), por extensão ou nome completo." },
  { slug: "code-view", name: "Code View", category: "Terminal", origin: "loccal", desktop: true, description: "Visualizador de código com realce de sintaxe próprio, numeração, quebra opcional e virtualização para arquivos grandes." },
  { slug: "code-editor", name: "Code Editor", category: "Terminal", origin: "loccal", desktop: true, description: "Editor de código sem dependências: realce, numeração, Tab, indentação automática, Ctrl+S e linha inicial." },
  { slug: "command-block", name: "Command Block", category: "IA", origin: "loccal", desktop: true, description: "Comando sugerido com copiar, inserir e executar, com aviso de risco e confirmação em comandos destrutivos." },
  { slug: "ai-panel", name: "AI Panel", category: "IA", origin: "loccal", desktop: true, description: "Painel de conversa em streaming com estados desativado, offline e sem modelo, e blocos de comando." },
  { slug: "model-list", name: "Model List", category: "IA", origin: "loccal", desktop: true, description: "Lista de modelos instalados para habilitar, com modelo padrão, busca e tamanho." },
  { slug: "connection-status", name: "Connection Status", category: "IA", origin: "loccal", desktop: true, description: "Estado de conexão com latência, versão, estado do circuit breaker e teste manual." },
  { slug: "settings-layout", name: "Settings Layout", category: "Desktop", origin: "loccal", desktop: true, description: "Navegação lateral por seções com rodapé de salvar e descartar e atalho Ctrl+S." },
  { slug: "metric-grid", name: "Metric Grid", category: "Desktop", origin: "loccal", desktop: true, description: "Grade densa de métricas de telemetria com valores tabulares, dica e tom por estado." },
  { slug: "log-panel", name: "Log Panel", category: "Desktop", origin: "loccal", desktop: true, description: "Painel de logs com filtro por nível e texto, destaque da busca, seguir fim e limpar." },
  { slug: "hash-chain", name: "Hash Chain", category: "Desktop", origin: "loccal", desktop: true, description: "Lista de elos SHA-256 encadeados com status, topo copiável e verificação sob demanda." },
  { slug: "locale-switch", name: "Locale Switch", category: "Desktop", origin: "loccal", desktop: true, description: "Seletor PT | EN | ES com persistência e sincronização entre janelas." },
  { slug: "scrollable", name: "Scrollable", category: "Blocos", origin: "loccal", source: "components/blocks/scrollable.tsx", description: "Modelos de rolagem: fina, desktop, oculta, com sombras de borda e com trilho." },
  { slug: "container", name: "Container, Section e Main", category: "Blocos", origin: "loccal", source: "components/blocks/container.tsx", description: "Container, Section, Main, Aside e PageHeader: a estrutura base de qualquer página." },
  { slug: "site-header", name: "Site Header", category: "Blocos", origin: "loccal", source: "components/blocks/site-header.tsx", description: "Navbar de site com marca, links, ações e menu em gaveta no mobile." },
  { slug: "site-footer", name: "Site Footer", category: "Blocos", origin: "loccal", source: "components/blocks/site-footer.tsx", description: "Rodapé com marca, colunas de links e linha legal." },
  { slug: "hero", name: "Hero", category: "Blocos", origin: "loccal", source: "components/blocks/hero.tsx", description: "Seção de abertura centralizada ou dividida, com selo, ações e mídia." },
  { slug: "feature-grid", name: "Feature Grid", category: "Blocos", origin: "loccal", source: "components/blocks/feature-grid.tsx", description: "Grade de recursos com ícone, título e descrição, separada por hairlines." },
  { slug: "pricing", name: "Pricing", category: "Blocos", origin: "loccal", source: "components/blocks/pricing.tsx", description: "Planos com preço, lista de recursos e destaque." },
  { slug: "cta", name: "Call to Action", category: "Blocos", origin: "loccal", source: "components/blocks/cta.tsx", description: "Faixa de chamada para ação com título, descrição e botões." },
  { slug: "testimonials", name: "Testimonials e Logos", category: "Blocos", origin: "loccal", source: "components/blocks/testimonials.tsx", description: "Depoimentos com avatar e faixa de logos de clientes." },
  { slug: "faq", name: "FAQ", category: "Blocos", origin: "loccal", source: "components/blocks/faq.tsx", description: "Perguntas frequentes em acordeão." },
  { slug: "sidebar", name: "Sidebar", category: "Blocos", origin: "loccal", source: "components/blocks/sidebar.tsx", description: "Navegação lateral para web (links) e app (estado), com modo trilho de ícones." },
  { slug: "docs-layout", name: "Docs Layout", category: "Blocos", origin: "loccal", source: "components/blocks/docs-layout.tsx", description: "Navegação, artigo e índice 'nesta página' para documentação." },
  { slug: "app-shell", name: "App Shell", category: "Blocos", origin: "loccal", source: "components/blocks/app-shell.tsx", description: "Shell de aplicativo cloud com sidebar, topbar de 48px e área rolável." },
  { slug: "desktop-shell", name: "Desktop Shell", category: "Blocos", origin: "loccal", source: "components/blocks/desktop-shell.tsx", description: "App desktop Wails: TitleBar 38px, Ribbon 44px, corpo e StatusBar 24px." },
  { slug: "settings-page", name: "Settings Page", category: "Blocos", origin: "loccal", source: "components/blocks/settings-page.tsx", description: "Página de configurações web com seções, formulários e barra de salvar." },
  { slug: "auth-page", name: "Auth Page", category: "Blocos", origin: "loccal", source: "components/blocks/auth-page.tsx", description: "Entrar, criar conta e recuperar acesso em uma só página." },
  { slug: "status-page", name: "Status Page", category: "Blocos", origin: "loccal", source: "components/blocks/status-page.tsx", description: "Estados vazio, 404, erro e manutenção." },
]

export function getEntry(slug: string) {
  return registry.find((entry) => entry.slug === slug)
}

export function groupedRegistry() {
  return categories.map((category) => ({
    category,
    items: registry.filter((entry) => entry.category === category),
  }))
}
