import Link from "next/link"
import { Cta } from "@/components/blocks/cta"
import { Faq } from "@/components/blocks/faq"
import { FeatureGrid } from "@/components/blocks/feature-grid"
import { Hero } from "@/components/blocks/hero"
import { Main, Section } from "@/components/blocks/container"
import ScrollableDemo from "@/components/demos/scrollable"
import { ComponentMosaic } from "@/components/site/component-mosaic"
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
import { iconEntries } from "@/lib/icon-data"
import { registry } from "@/lib/registry"
import { templateGroups, templates } from "@/lib/templates"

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
  { name: "React", state: "Disponível", tone: "brand", text: "Todos os componentes, blocos e modelos desta página." },
  { name: "JavaScript puro", state: "Em desenvolvimento", tone: "secondary", text: "Web Components sem framework, com os mesmos tokens." },
  { name: "Vue", state: "Planejado", tone: "outline", text: "Adaptação dos componentes sobre o mesmo núcleo de comportamento." },
  { name: "Svelte", state: "Planejado", tone: "outline", text: "Adaptação dos componentes sobre o mesmo núcleo de comportamento." },
] as const

const faq = [
  { question: "O Loccal UI é só para React?", answer: "Hoje sim. Há um pacote de Web Components em desenvolvimento e adaptações para Vue e Svelte no roteiro, todas compartilhando os mesmos tokens." },
  { question: "Funciona em aplicativos desktop?", answer: "Foi desenhado para isso: janela sem moldura, TitleBar de 38px, Ribbon de 44px, StatusBar de 24px, regiões arrastáveis e controles para Windows e Linux." },
  { question: "Como troco a cor de destaque?", answer: "Toda a identidade vive em um token de acento. Troque-o e a interface inteira acompanha, nos temas claro e escuro." },
  { question: "Posso usar em outros idiomas?", answer: "Sim. Os textos entram por propriedades de rótulos e o Loccal UI suporta pt-BR, en-US e es-ES." },
  { question: "Como acompanho as versões?", answer: "O pacote @loccal/ui segue versionamento semântico, com registro de mudanças e verificação de contrato a cada publicação." },
]

export default function HomePage() {
  const blocks = registry.filter((e) => e.category === "Blocos")
  const iconCount = iconEntries().length
  return (
    <>
      <SiteHeader />
      <Main>
        <Hero
          layout="split"
          badge={
            <Link href="/templates" className="flex items-center gap-2 rounded-full bg-card py-1 pr-3 pl-1 text-xs text-muted-foreground shadow-surface transition-colors hover:text-foreground">
              <span className="flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 font-medium text-brand"><SparklesIcon className="size-3" />Novo</span>
              {templates.length} modelos prontos para copiar
              <ArrowRightIcon className="size-3" />
            </Link>
          }
          title="Interfaces com acabamento de instrumento de precisão."
          description={`${registry.length} componentes, blocos de página e ${iconCount} ícones próprios para web e desktop. Hairlines de 1px, elevação em camadas e um único acento.`}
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
            <Stat label="Componentes" value={registry.length - blocks.length} hint="formulários, dados, overlays e desktop" />
            <Stat label="Ícones próprios" value={iconCount} hint="traço único de 1,5px" />
            <Stat label="Blocos de página" value={blocks.length} hint="site, app e desktop" />
            <Stat label="Modelos" value={templates.length} hint="websites, cloud e desktop" />
          </div>
        </Section>

        <Section id="componentes" eyebrow="Componentes" title="Do botão ao terminal. Tudo no mesmo sistema." description="Formulários, dados, overlays, navegação e peças de desktop e IA, com a mesma densidade e o mesmo acabamento.">
          <ComponentMosaic />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/components/button" />}>Explorar todos os componentes<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="blocos" tone="canvas" eyebrow="Blocos" title="Páginas inteiras, não só peças." description="Navbar, hero, preços, FAQ, sidebar, shell de app, shell desktop, configurações, autenticação e páginas de estado. Todos com rótulos por propriedades.">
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

        <Section id="icones" eyebrow="Ícones" title={`${iconCount} ícones próprios, no mesmo traço.`} description="Uma biblioteca de ícones feita para interfaces técnicas: terminal, arquivos, Git, IA, janela e rede. Importação por nome, sem dependências.">
          <IconStrip />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/icons" />}>Buscar ícones<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="desktop" tone="canvas" eyebrow="Desktop" title="Apps nativos com Go e Wails, no Windows e no Linux." description="Janela sem moldura com TitleBar de 38px arrastável, Ribbon de 44px e StatusBar de 24px. Controles de janela no estilo de cada plataforma.">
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

        <Section id="rolagem" eyebrow="Rolagem" title="Cinco modelos de barra de rolagem." description="Fina, desktop, oculta, com sombras de borda e com trilho. Componente e utilitários CSS.">
          <ScrollableDemo />
          <div><Button variant="outline" nativeButton={false} render={<Link href="/docs/scrolling" />}>Documentação de rolagem<ArrowRightIcon /></Button></div>
        </Section>

        <Section id="modelos" tone="canvas" eyebrow="Modelos" title="Comece por um modelo pronto." description="Cada modelo tem pré-visualização ao vivo, visão desktop e mobile quando faz sentido, e código completo para colar no projeto.">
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

        <Section id="instalacao" eyebrow="Instalação" title="Instale com npm ou pnpm." description="O pacote @loccal/ui segue versionamento semântico e traz tokens, utilitários e componentes.">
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
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Badge variant="outline" className="font-mono">@loccal/ui 0.2.0</Badge>
            <span>Versionamento semântico, registro de mudanças e verificação de contrato.</span>
          </div>
        </Section>

        <Section id="roteiro" tone="canvas" eyebrow="Roteiro" title="React hoje. O resto vem depois." description="O mesmo sistema visual e os mesmos tokens para cada tecnologia.">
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
