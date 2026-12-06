import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { Callout, TokenTable } from "@/components/site/ds"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { checklistItems } from "@/lib/component-status"

export const metadata = { title: "Recursos para designers" }

const downloads = [
  { href: "/design-tokens/tokens-studio.json", name: "tokens-studio.json", note: "Tokens Studio: conjuntos core, light, dark, hc-light, hc-dark e temas prontos." },
  { href: "/design-tokens/variables.json", name: "variables.json", note: "Variáveis do Figma: uma coleção com modos (claro, escuro, alto contraste e acentos)." },
  { href: "/design-tokens/tokens.css", name: "tokens.css", note: "CSS variables geradas, para protótipos em código." },
  { href: "/design-tokens/contrast.json", name: "contrast.json", note: "Razões de contraste por tema e par." },
]

const anatomy = [
  { name: "Botão", parts: ["Contêiner (raio lg, altura 28/32/40px)", "Ícone opcional (16px, início ou fim)", "Rótulo (medium, caixa de frase)", "Anel de foco (3px, --ring a 50%)"], states: "padrão, hover, foco, pressionado (1px abaixo), desabilitado (50%), carregando" },
  { name: "Campo (Field)", parts: ["Rótulo visível", "Entrada (altura 32px, borda --input)", "Descrição ou ajuda", "Mensagem de erro (liga por aria-describedby)"], states: "padrão, foco, preenchido, inválido, desabilitado, somente leitura" },
  { name: "Diálogo", parts: ["Scrim (--loccal-z-overlay)", "Superfície flutuante (raio xl)", "Título e descrição", "Ações (primária à direita)", "Fechar (Esc e botão)"], states: "abrindo, aberto, fechando; foco preso; rolagem interna" },
  { name: "Linha de tabela", parts: ["Célula de seleção", "Células de texto (esquerda)", "Células numéricas (direita, tabular-nums)", "Ações por linha (menu)"], states: "padrão, hover, selecionada, foco, desabilitada" },
]

export default function DesignResourcesPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Recursos para designers" description="Os mesmos tokens do código, prontos para o Figma, e uma visão geral de componentes com anatomia e estados." />
      <DocSection title="Tokens para o Figma" className="pt-0">
        <TokenTable head={["Arquivo", "Conteúdo"]} rows={downloads.map((d) => [<a key={d.href} href={d.href} download className="underline underline-offset-2">{d.name}</a>, d.note])} />
        <Prose>
          <p><strong>Tokens Studio:</strong> em Settings, Add new, escolha “JSON” ou cole o conteúdo de <code>tokens-studio.json</code>; ative o tema desejado (Claro, Escuro, Alto contraste). <strong>Variáveis nativas:</strong> use um plugin de importação de variáveis com <code>variables.json</code>; os modos mantêm os nomes do código.</p>
          <p>A fonte única é <code>packages/tokens/src/*.tokens.json</code> (formato W3C Design Tokens). Os arquivos acima são gerados por <code>npm run tokens:build</code>; não edite à mão. Cores vão em hexadecimal para o Figma (o código usa OKLCH, valores equivalentes).</p>
        </Prose>
        <Callout title="Temas de marca">Uma marca própria é uma sobrescrita de <code>--brand</code> e <code>--brand-foreground</code>. No Figma, duplique o modo claro/escuro e troque só essas duas variáveis; confira o contraste em <a className="underline underline-offset-2" href="/docs/foundations/color">Cor</a>.</Callout>
      </DocSection>
      <DocSection title="Estados dos componentes">
        <Prose><p>Estados reais renderizados com os componentes da biblioteca (foco simulado por classe).</p></Prose>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
            <p className="text-xs font-medium text-muted-foreground">Botão</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button>Padrão</Button>
              <Button className="ring-3 ring-ring/50">Foco</Button>
              <Button disabled>Desabilitado</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="destructive">Destrutivo</Button>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
            <p className="text-xs font-medium text-muted-foreground">Campo</p>
            <Input aria-label="Padrão" placeholder="Padrão" />
            <Input aria-label="Foco" placeholder="Foco" className="border-ring ring-3 ring-ring/50" />
            <Input aria-label="Inválido" defaultValue="valor" aria-invalid />
            <Input aria-label="Desabilitado" placeholder="Desabilitado" disabled />
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
            <p className="text-xs font-medium text-muted-foreground">Badge</p>
            <div className="flex flex-wrap gap-2"><Badge>Padrão</Badge><Badge variant="secondary">Secundário</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Destrutivo</Badge></div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-card p-5 shadow-surface">
            <p className="text-xs font-medium text-muted-foreground">Alert</p>
            <Alert><AlertTitle>Informação</AlertTitle><AlertDescription>Mensagem contextual.</AlertDescription></Alert>
            <Alert variant="destructive"><AlertTitle>Erro</AlertTitle><AlertDescription>Algo precisa de atenção.</AlertDescription></Alert>
          </div>
        </div>
      </DocSection>
      <DocSection title="Anatomia">
        <div className="grid gap-4 sm:grid-cols-2">
          {anatomy.map((a) => (
            <section key={a.name} className="flex flex-col gap-2 rounded-xl bg-card p-5 shadow-surface" aria-label={a.name}>
              <h3 className="text-sm font-medium">{a.name}</h3>
              <ol className="list-decimal pl-5 text-sm text-muted-foreground">{a.parts.map((p) => <li key={p}>{p}</li>)}</ol>
              <p className="text-xs text-muted-foreground"><strong className="font-medium text-foreground">Estados:</strong> {a.states}</p>
            </section>
          ))}
        </div>
        <Prose><p>Todo componente novo entrega anatomia, estados e especificações de densidade junto da demo, conforme o checklist de governança ({checklistItems.map((i) => i.title.toLowerCase()).join(", ")}).</p></Prose>
      </DocSection>
    </article>
  )
}
