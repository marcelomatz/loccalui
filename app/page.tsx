import Link from "next/link"
import { Cta } from "@/components/blocks/cta"
import { Faq } from "@/components/blocks/faq"
import { FeatureGrid } from "@/components/blocks/feature-grid"
import { Hero } from "@/components/blocks/hero"
import { Main, Section } from "@/components/blocks/container"
import ScrollableDemo from "@/components/demos/scrollable"
import { ComponentGallery, type GalleryGroup } from "@/components/site/component-gallery"
import { CountUp } from "@/components/site/count-up"
import { EditorShowcase } from "@/components/site/editor-showcase"
import { NpmPackages, timeAgo } from "@/components/site/npm-packages"
import { ReleaseTimeline } from "@/components/site/release-timeline"
import { CodeBlock } from "@/components/site/code-block"
import { HomeShowcase, type HomeShowcaseLabels } from "@/components/site/home-showcase"
import { IconStrip } from "@/components/site/icon-strip"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { BrandSwatches } from "@/components/site/theme-controls"
import { InstallTabs } from "@/components/site/install-tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowRightIcon, BoxIcon, CodeIcon, GlobeIcon, LayersIcon, LayoutDashboardIcon, MonitorIcon, PaletteIcon, ShieldCheckIcon, SparklesIcon, TerminalIcon, ZapIcon,
} from "@/components/ui/icons"
import { Stat } from "@/components/ui/stat"
import { registry } from "@/lib/registry"
import { getNpmSnapshot, libraryStats, uiVersion } from "@/lib/site-stats"
import { templateGroups, templates } from "@/lib/templates"

// Os numeros do npm (versao, downloads, historico) sao relidos no servidor a cada hora.
export const revalidate = 3600

const showcase: HomeShowcaseLabels = {
  windows: "Windows",
  linux: "Linux",
  platform: "Plataforma da janela",
  nav: { home: "Início", files: "Arquivos", terminal: "Terminal", settings: "Ajustes" },
  group: "Ações",
  run: "Executar",
  open: "Abrir",
  table: { name: "Processo", status: "Estado", cpu: "CPU", caption: "Processos em execução" },
  stats: { cpu: "CPU", mem: "Memória" },
  ready: "Pronto",
  synced: "Sincronizado",
}

const roadmap = [
  { name: "React", state: "Disponível", tone: "brand", text: "@loccal/ui: todos os componentes, blocos e modelos desta página." },
  { name: "JavaScript puro", state: "Disponível", tone: "brand", text: "@loccal/core: máquinas de estado, realce de sintaxe e ícones de arquivo, sem framework." },
  { name: "Vue", state: "Disponível", tone: "brand", text: "@loccal/vue: adaptadores sobre o mesmo núcleo de comportamento." },
  { name: "Svelte e Angular", state: "Disponível", tone: "brand", text: "@loccal/svelte e @loccal/angular, com os mesmos tokens e o mesmo núcleo." },
] as const

const faq = [
  { question: "O Loccal UI é só para React?", answer: "Não. Os componentes completos são React (@loccal/ui); o núcleo de comportamento (@loccal/core) é independente de framework e já há adaptadores para Vue, Svelte e Angular, todos compartilhando os mesmos tokens." },
  { question: "Funciona em aplicativos desktop?", answer: "Foi desenhado para isso: janela sem moldura, TitleBar de 38px, Ribbon de 44px, StatusBar de 24px, regiões arrastáveis e controles para Windows e Linux." },
  { question: "Como troco a cor de destaque?", answer: "Toda a identidade vive em um token de acento. Troque-o e a interface inteira acompanha, nos temas claro e escuro." },
  { question: "Posso usar em outros idiomas?", answer: "Sim. Os textos entram por propriedades de rótulos e o Loccal UI suporta pt-BR, en-US e es-ES." },
  { question: "Como acompanho as versões?", answer: "Os pacotes seguem versionamento semântico, com registro de mudanças e verificação de contrato a cada publicação. Esta página lê a versão atual e o histórico direto do npm." },
]

const groupDefs: { id: string; label: string; categories: string[]; slugs: string[]; hint: string }[] = [
  { id: "formularios", label: "Formulários", categories: ["Formulários"], slugs: ["field", "switch", "slider", "input-otp", "number-field", "select"], hint: "Campos densos, acessíveis e com teclado em primeiro lugar. Experimente digitar, arrastar e navegar com as setas." },
  { id: "acoes", label: "Ações e navegação", categories: ["Ações", "Navegação"], slugs: ["split-button", "toggle-group", "button-group", "tabs", "pagination", "kbd"], hint: "Botões, segmentos, abas e atalhos. Tudo com foco visível e comportamento previsível." },
  { id: "dados", label: "Dados", categories: ["Exibição de dados"], slugs: ["data-table", "stat", "timeline", "tree-view", "chart", "accordion"], hint: "Tabelas ordenáveis, métricas, árvores e gráficos com algarismos tabulares." },
  { id: "feedback", label: "Feedback e overlays", categories: ["Feedback", "Overlays"], slugs: ["alert", "progress", "stepper", "dialog", "tooltip", "empty"], hint: "Estados de carregamento, avisos e camadas sobrepostas que respeitam ESC e foco." },
  { id: "desktop", label: "Desktop", categories: ["Desktop"], slugs: ["status-bar", "metric-grid", "log-panel", "hash-chain", "locale-switch", "window-frame"], hint: "Peças de app nativo: barra de status, painel de logs, métricas e trilha forense." },
  { id: "terminal", label: "Terminal e IA", categories: ["Terminal", "IA"], slugs: ["terminal-tabs", "file-tree", "command-block", "ai-panel", "history-palette", "connection-status"], hint: "O que sustenta apps de terminal: abas de shell, árvore de arquivos, comandos com aviso de risco e painel de IA." },
]

export default async function HomePage() {
  const blocks = registry.filter((e) => e.category === "Blocos")
  const stats = libraryStats()
  const iconCount = stats.icons
  const npm = await getNpmSnapshot()
  const uiPkg = npm.packages.find((p) => p.name === "@loccal/ui")
  const totalDownloads = npm.packages.reduce((n, p) => n + (p.weeklyDownloads ?? 0), 0)
  const gallery: GalleryGroup[] = groupDefs.map((g) => {
    const inGroup = registry.filter((e) => g.categories.includes(e.category))
    return {
      id: g.id,
      label: g.label,
      hint: g.hint,
      count: inGroup.length,
      items: g.slugs.flatMap((slug) => {
        const e = registry.find((x) => x.slug === slug)
        return e ? [{ slug: e.slug, name: e.name, description: e.description }] : []
      }),
    }
  })
  return (
    <>
      <SiteHeader />
      <Main className="[&_[data-slot=container]]:max-w-[1680px]">
        <Hero
          layout="split"
          badge={
            <a href="https://www.npmjs.com/package/@loccal/ui" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-card py-1 pr-3 pl-1 text-xs text-muted-foreground shadow-surface transition-colors hover:text-foreground">
              <span className="flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 font-medium text-brand"><SparklesIcon className="size-3" />v{uiPkg?.version ?? uiVersion}</span>
              {uiPkg?.publishedAt ? `publicada ${timeAgo(uiPkg.publishedAt)} no npm` : "no npm"}
              <ArrowRightIcon className="size-3" />
            </a>
          }
          title="Interfaces com acabamento de instrumento de precisão."
          description={`${stats.components} componentes, ${stats.blocks} blocos de página, ${iconCount} ícones e ${stats.templates} modelos para web e desktop, em ${stats.packages} pacotes no npm. Hairlines de 1px, elevação em camadas e um único acento.`}
          actions={
            <>
              <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>Começar<ArrowRightIcon /></Button>
              <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/templates" />}>Ver modelos</Button>
            </>
          }
          footnote={
            <div className="flex flex-col gap-2">
              <span className="text-xs text-muted-foreground">Troque o acento: a página inteira acompanha</span>
              <BrandSwatches />
            </div>
          }
          media={<HomeShowcase labels={showcase} />}
        />

        <Section tone="canvas" className="py-8 md:py-10" aria-label="Números da biblioteca">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Componentes" value={<CountUp value={stats.components} />} hint="formulários, dados, overlays, desktop, terminal e IA" />
            <Stat label="Exports públicos" value={<CountUp value={stats.exports} />} hint={`em ${stats.modules} módulos importáveis, com contrato verificado`} />
            <Stat label="Ícones próprios" value={<CountUp value={iconCount} />} hint="traço único de 1,5px" />
            <Stat label="Blocos e modelos" value={<CountUp value={blocks.length + stats.templates} />} hint={`${blocks.length} blocos de página e ${stats.templates} modelos`} />
            <Stat label="Pacotes no npm" value={<CountUp value={stats.packages} />} hint="React, Vue, Svelte, Angular e núcleo" />
            <Stat label="Versão atual" value={<span className="font-mono">{uiPkg?.version ?? uiVersion}</span>} hint={npm.live ? "lida do npm agora" : "versão do código-fonte"} />
            <Stat label="Downloads na semana" value={npm.live && totalDownloads > 0 ? <CountUp value={totalDownloads} /> : "—"} hint={totalDownloads > 0 ? "soma dos seis pacotes, 7 dias" : "o npm ainda não contabilizou downloads"} />
            <Stat label="Idiomas" value={<CountUp value={stats.locales} />} hint="pt-BR, en-US e es-ES" />
          </div>
        </Section>

        <Section id="componentes" eyebrow="Componentes" title="Do botão ao terminal. Tudo funcionando, no mesmo sistema." description="Escolha um grupo e use os componentes de verdade: são os mesmos que você importa do pacote, com a mesma densidade e o mesmo acabamento.">
          <ComponentGallery groups={gallery} />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/components/button" />}>Explorar os {stats.components} componentes<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="editor" tone="canvas" eyebrow="Novo" title="Um editor de código dentro da biblioteca." description="O CodeEditor usa o mesmo realce do CodeView, com numeração, Tab, indentação automática e Ctrl+S. Sem dependências, e já edita arquivos em um app de terminal real.">
          <EditorShowcase />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" nativeButton={false} render={<Link href="/docs/components/code-editor" />}>Documentação do CodeEditor<ArrowRightIcon /></Button>
            <Button variant="ghost" nativeButton={false} render={<Link href="/docs/components/code-view" />}>CodeView</Button>
          </div>
        </Section>

        <Section id="blocos" eyebrow="Blocos" title="Páginas inteiras, não só peças." description="Navbar, hero, preços, FAQ, sidebar, shell de app, shell desktop, configurações, autenticação e páginas de estado. Todos com rótulos por propriedades.">
          <FeatureGrid
            columns={3}
            items={blocks.slice(0, 9).map((b, i) => ({
              icon: [<LayoutDashboardIcon key="a" />, <LayersIcon key="b" />, <MonitorIcon key="c" />][i % 3],
              title: b.name,
              description: b.description,
              href: `/docs/components/${b.slug}`,
            }))}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" nativeButton={false} render={<Link href="/blocks" />}>Ver todos os blocos<ArrowRightIcon /></Button>
          </div>
        </Section>

        <Section id="icones" tone="canvas" eyebrow="Ícones" title={`${iconCount} ícones próprios, no mesmo traço.`} description="Uma biblioteca de ícones feita para interfaces técnicas: terminal, arquivos, Git, IA, janela e rede. Importação por nome, sem dependências.">
          <IconStrip />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/icons" />}>Buscar ícones<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="desktop" eyebrow="Desktop" title="Apps nativos com Go e Wails, no Windows e no Linux." description="Janela sem moldura com TitleBar de 38px arrastável, Ribbon de 44px e StatusBar de 24px. Controles de janela no estilo de cada plataforma.">
          <FeatureGrid
            columns={4}
            items={[
              { icon: <MonitorIcon />, title: "Windows", description: "Mínimo, maximizar e fechar no padrão do sistema." },
              { icon: <TerminalIcon />, title: "Linux", description: "Controles circulares discretos, compatíveis com GNOME e KDE." },
              { icon: <ZapIcon />, title: "Teclado primeiro", description: "Paleta de comandos, atalhos e ESC em todo overlay." },
              { icon: <ShieldCheckIcon />, title: "Densidade nativa", description: "Linhas de 28px, algarismos tabulares e sem cartões gigantes." },
            ]}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" nativeButton={false} render={<Link href="/docs/desktop" />}>Guia desktop<ArrowRightIcon /></Button>
          </div>
        </Section>

        <Section id="rolagem" tone="canvas" eyebrow="Rolagem" title="Cinco modelos de barra de rolagem." description="Fina, desktop, oculta, com sombras de borda e com trilho. Componente e utilitários CSS.">
          <ScrollableDemo />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/scrolling" />}>Documentação de rolagem<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="modelos" eyebrow="Modelos" title="Comece por um modelo pronto." description="Cada modelo tem pré-visualização ao vivo, visão desktop e mobile quando faz sentido, e código completo para colar no projeto.">
          <ul className="grid gap-4 md:grid-cols-3">
            {templateGroups.map((g) => (
              <li key={g.id} className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
                <div className="flex items-center gap-2"><BoxIcon className="size-4 text-brand" /><h3 className="text-sm font-medium">{g.title}</h3></div>
                <p className="text-sm text-muted-foreground">{g.description}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {templates.filter((t) => t.group === g.id).map((t) => (
                    <li key={t.slug}><Link href={`/templates/${t.slug}`}><Badge variant="secondary" className="transition-colors hover:bg-muted">{t.name}</Badge></Link></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div><Button nativeButton={false} render={<Link href="/templates" />}>Abrir a galeria<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="pacotes" tone="canvas" eyebrow="npm" title="Seis pacotes publicados." description={npm.live ? "Versão, downloads e data de publicação lidos agora do registro do npm." : "O npm não respondeu agora; mostrando as versões do código-fonte."}>
          <NpmPackages packages={npm.packages} live={npm.live} />
        </Section>

        <Section id="instalacao" eyebrow="Instalação" title="Instale com npm ou pnpm." description="O pacote @loccal/ui traz tokens, utilitários e componentes.">
          <div className="grid min-w-0 gap-6 lg:grid-cols-2">
            <InstallTabs
              npm={<CodeBlock lang="bash" code="npm install @loccal/ui" />}
              pnpm={<CodeBlock lang="bash" code="pnpm add @loccal/ui" />}
            />
            <CodeBlock title="app.tsx" code={`import { Button } from "@loccal/ui/button"

export function Salvar() {
  return <Button>Salvar</Button>
}`} />
          </div>
        </Section>

        <Section id="versoes" tone="canvas" eyebrow="Versões" title="Histórico de publicações." description="Versionamento semântico, registro de mudanças e verificação de contrato a cada release. As datas vêm do npm.">
          <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_20rem]">
            <ReleaseTimeline releases={npm.releases} />
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <p>O contrato público registra, para cada módulo e cada export, a versão em que apareceu. Uma mudança que quebra a API é bloqueada antes de publicar.</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" nativeButton={false} render={<a href="https://github.com/marcelomatz/loccalui/blob/main/packages/ui/CHANGELOG.md" target="_blank" rel="noreferrer" />}>Registro de mudanças</Button>
                <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/docs/governance" />}>Governança</Button>
              </div>
            </div>
          </div>
        </Section>

        <Section id="roteiro" eyebrow="Frameworks" title="O mesmo sistema em cada tecnologia." description="O mesmo sistema visual e os mesmos tokens para cada tecnologia.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r) => (
              <li key={r.name} className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
                <div className="flex items-center justify-between gap-2"><h3 className="flex items-center gap-2 text-sm font-medium"><CodeIcon className="size-4 text-muted-foreground" />{r.name}</h3><Badge variant={r.tone}>{r.state}</Badge></div>
                <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Perguntas" title="Perguntas frequentes" align="center">
          <Faq items={faq} />
        </Section>

        <Section size="lg" className="pt-0">
          <Cta
            title="Monte sua próxima interface com o Loccal UI."
            description="Comece pela documentação ou parta de um modelo pronto."
            actions={
              <>
                <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>Começar</Button>
                <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/templates" />}><PaletteIcon />Ver modelos</Button>
              </>
            }
          />
        </Section>
      </Main>
      <SiteFooter />
    </>
  )
}
