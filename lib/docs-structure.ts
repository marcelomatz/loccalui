// Estrutura única da documentação: navegação lateral, busca, índice e teste de links partem daqui.
import { foundations, guides } from "./foundations.ts"
import { frameworks } from "./frameworks.ts"
import { groupedRegistry, registry } from "./registry.ts"

export type NavItem = { title: string; href: string; description?: string }
export type NavGroup = { title: string; items: NavItem[] }
export type NavSection = { id: string; title: string; href?: string; groups: NavGroup[] }

/** Páginas em Markdown (fonte em docs/ ou em packages/ui/docs/), servidas por /docs/<slug>. */
export const markdownDocs = [
  { slug: "versioning", title: "Versionamento e changelog", file: "packages/ui/docs/VERSIONING.md", description: "Semver, contrato da API pública, depreciação e como publicar." },
  { slug: "changelog", title: "Changelog", file: "packages/ui/CHANGELOG.md", description: "Histórico de versões do @loccal/ui." },
  { slug: "contributing", title: "Contribuindo", file: "docs/CONTRIBUINDO.md", description: "Como adicionar componentes, rodar os testes e abrir mudancas." },
  { slug: "structure", title: "Estrutura do repositório", file: "docs/ESTRUTURA.md", description: "Pastas, pacotes e o que vive onde." },
  { slug: "architecture-vanilla", title: "Arquitetura da camada vanilla", file: "packages/ui/docs/ARQUITETURA-VANILLA.md", description: "Nucleo headless, custom elements e adaptadores por framework." },
] as const

const md = (slug: (typeof markdownDocs)[number]["slug"]): NavItem => {
  const d = markdownDocs.find((x) => x.slug === slug)!
  return { title: d.title, href: `/docs/${d.slug}`, description: d.description }
}

export const docsSections: NavSection[] = [
  {
    id: "intro",
    title: "Introdução",
    groups: [{ title: "Começar", items: [
      { title: "Introdução", href: "/docs", description: "O que é o Loccal UI e como a documentação está organizada." },
      { title: "Instalação", href: "/docs/installation", description: "Instale @loccal/ui, configure tokens e tema." },
    ] }],
  },
  {
    id: "foundations",
    title: "Fundamentos",
    groups: [
      { title: "Design system", items: [{ title: "Visão geral", href: "/docs/foundations" }, ...foundations.map((f) => ({ title: f.title, href: `/docs/foundations/${f.slug}`, description: f.description })), { title: "Recursos para designers", href: "/docs/design-resources", description: guides.find((g) => g.href === "/docs/design-resources")?.description }] },
    ],
  },
  { id: "tokens", title: "Tokens", groups: [{ title: "Tokens", items: [{ title: "Tokens e temas", href: "/docs/theming", description: "Variáveis CSS, temas Obsidian e Alabaster, marcas e alto contraste." }] }] },
  { id: "icons", title: "Ícones", groups: [{ title: "Ícones", items: [{ title: "Galeria de ícones", href: "/docs/icons", description: "Ícones próprios, busca e uso." }] }] },
  {
    id: "components",
    title: "Componentes",
    groups: groupedRegistry().filter((g) => g.category !== "Blocos").map((g) => ({
      title: g.category,
      items: g.items.map((e) => ({ title: e.name, href: `/docs/components/${e.slug}`, description: e.description })),
    })),
  },
  {
    id: "blocks",
    title: "Blocos",
    groups: [{ title: "Blocos", items: [
      { title: "Galeria de blocos", href: "/blocks", description: "Estruturas de página prontas para montar sites e aplicativos." },
      ...registry.filter((e) => e.category === "Blocos").map((e) => ({ title: e.name, href: `/docs/components/${e.slug}`, description: e.description })),
    ] }],
  },
  { id: "templates", title: "Modelos", groups: [{ title: "Modelos", items: [{ title: "Galeria de modelos", href: "/templates", description: "Páginas completas para começar um projeto." }] }] },
  {
    id: "desktop",
    title: "Desktop e Wails",
    groups: [{ title: "Desktop e Wails", items: [
      { title: "Desktop com Wails", href: "/docs/desktop", description: "Janela sem moldura, TitleBar, StatusBar e densidade nativa." },
      { title: "Rolagem", href: "/docs/scrolling", description: "Modelos de rolagem para web e desktop." },
    ] }],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    groups: [{ title: "Frameworks", items: [
      { title: "Visão geral", href: "/docs/frameworks", description: "O que roda em cada framework e como escolher." },
      ...frameworks.map((f) => ({ title: f.title, href: `/docs/frameworks/${f.id}`, description: f.summary })),
      { title: "Matriz de suporte", href: "/docs/frameworks/matrix", description: "Componente por alvo: suportado, parcial ou ausente." },
      { title: "Recursos de CSS e navegadores", href: "/docs/frameworks/css", description: "Recursos de CSS exigidos e suporte mínimo de navegadores." },
      md("architecture-vanilla"),
    ] }],
  },
  { id: "a11y", title: "Acessibilidade", groups: [{ title: "Acessibilidade", items: [{ title: "Acessibilidade", href: "/docs/accessibility", description: guides.find((g) => g.href === "/docs/accessibility")?.description }] }] },
  {
    id: "patterns",
    title: "Padrões",
    groups: [{ title: "Padrões", items: [
      { title: "Padrões de interface", href: "/docs/patterns", description: guides.find((g) => g.href === "/docs/patterns")?.description },
      { title: "Voz e conteúdo", href: "/docs/content", description: guides.find((g) => g.href === "/docs/content")?.description },
    ] }],
  },
  {
    id: "versions",
    title: "Versionamento",
    groups: [{ title: "Versionamento e governança", items: [
      { title: "Governança", href: "/docs/governance", description: guides.find((g) => g.href === "/docs/governance")?.description },
      md("versioning"),
      md("changelog"),
    ] }],
  },
  {
    id: "contributing",
    title: "Contribuição",
    groups: [{ title: "Contribuição", items: [md("contributing"), md("structure")] }],
  },
]

export const flatNav: (NavItem & { section: string; group: string })[] = docsSections.flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => ({ ...i, section: s.title, group: g.title }))))

/** Itens de primeiro nivel (usados no cabecalho e no teclado de busca). */
export const docsNav: NavItem[] = [
  { title: "Introdução", href: "/docs" },
  { title: "Instalação", href: "/docs/installation" },
  { title: "Componentes", href: "/docs/components/button" },
  { title: "Frameworks", href: "/docs/frameworks" },
  { title: "Blocos", href: "/blocks" },
  { title: "Modelos", href: "/templates" },
]
