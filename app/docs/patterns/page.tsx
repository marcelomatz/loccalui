import Link from "next/link"
import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { PatternsDemo } from "@/components/site/patterns-demo"
import { TokenTable } from "@/components/site/ds"

export const metadata = { title: "Padrões de interface" }

const rules = [
  { id: "formularios", title: "Formulários e validação", rows: [["Quando validar", "No envio e, depois do primeiro erro, ao sair do campo. Nunca enquanto a pessoa ainda digita pela primeira vez."], ["Onde mostrar", "Mensagem abaixo do campo, ligada por aria-describedby, com aria-invalid. Resumo no topo com role=alert e foco movido para ele."], ["Texto do erro", "Diz o que fazer, não só o que está errado: “Use um e-mail válido, como nome@empresa.com”."], ["Obrigatório", "Rótulo visível; nunca apenas placeholder."]], link: ["/docs/components/field", "Field"] },
  { id: "tabelas", title: "Tabelas e dados densos", rows: [["Alinhamento", "Texto à esquerda, números à direita com tabular-nums."], ["Ordenação e filtro", "Cabeçalho ordenável é botão com aria-sort; o filtro ativo é visível e removível."], ["Linhas", "28px no desktop, 40px na web; cabeçalho fixo (--loccal-z-sticky)."], ["Vazio e erro", "A tabela mostra o estado dentro do próprio corpo, mantendo o cabeçalho."]], link: ["/docs/components/data-table", "Data Table"] },
  { id: "navegacao", title: "Navegação", rows: [["Estrutura", "No máximo 2 níveis visíveis; o local atual usa aria-current=page."], ["Desktop", "Menubar, OmniCommand (Ctrl+K) e atalhos substituem menus profundos."], ["Mobile", "Menu em sheet; rodapé com no máximo 5 destinos."]], link: ["/docs/components/tabs", "Tabs"] },
  { id: "feedback", title: "Feedback e estados", rows: [["Vazio", "Explica o porquê e oferece a próxima ação principal."], ["Carregando", "Skeleton com a geometria final; role=status com texto para leitor de tela; sem spinner em menos de 300ms."], ["Erro", "Diz o que aconteceu, o que não foi afetado e como tentar de novo."], ["Sucesso", "Confirmação discreta (toast) quando a mudança não é visível na tela."]], link: ["/docs/components/empty", "Empty State"] },
  { id: "notificacoes", title: "Notificações", rows: [["Toast", "Confirma ações; some sozinho em 5s, mas é pausável e fica no histórico quando importa."], ["Alert inline", "Para problemas que a pessoa precisa resolver agora, junto do contexto."], ["Desfazer", "Preferir “Desfazer” a pedir confirmação em ações reversíveis."]], link: ["/docs/components/sonner", "Toast"] },
  { id: "confirmacao", title: "Confirmação destrutiva", rows: [["Quando", "Só para ações irreversíveis ou de grande alcance."], ["Texto", "Título com o nome do objeto; corpo diz o que será perdido; botão repete o verbo (“Excluir projeto”), nunca “OK”."], ["Foco", "Inicia em Cancelar; Esc cancela."], ["Alto risco", "Exigir digitar o nome do objeto."]], link: ["/docs/components/alert-dialog", "Alert Dialog"] },
  { id: "busca", title: "Busca", rows: [["Local", "Campo de busca ou OmniCommand; Ctrl+K em todo app."], ["Resultados", "Atualizam ao digitar (aria-live=polite), agrupados, com o termo destacado."], ["Sem resultado", "Mostra o termo buscado e sugere o que fazer."]], link: ["/docs/components/command", "Command Palette"] },
  { id: "onboarding", title: "Onboarding", rows: [["Princípio", "Aprender fazendo: etapas curtas, puláveis e retomáveis."], ["Passos", "Stepper com no máximo 5 etapas e progresso anunciado."], ["Dicas", "Uma por vez, dispensáveis, nunca bloqueando a tarefa."]], link: ["/docs/components/stepper", "Stepper"] },
  { id: "atalhos", title: "Atalhos de teclado", rows: [["Convenção", "Ctrl no Windows e Linux, Cmd no macOS; mostrar com Kbd."], ["Descoberta", "Atalho aparece nos menus e tooltips; “?” abre a lista."], ["Conflitos", "Não sobrescrever atalhos do sistema ou do leitor de tela; Esc sempre fecha a camada de cima."]], link: ["/docs/components/kbd", "Kbd"] },
]

export default function PatternsPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Padrões de interface" description="Receitas que combinam componentes para resolver problemas recorrentes. Os textos das demos existem em pt-BR, en-US e es-ES: troque o idioma abaixo." />
      <DocSection title="Demonstração viva" className="pt-0">
        <PatternsDemo />
      </DocSection>
      {rules.map((r) => (
        <DocSection key={r.id} title={r.title}>
          <TokenTable head={["Aspecto", "Regra"]} rows={r.rows} />
          <Prose><p>Componente principal: <Link className="underline underline-offset-2" href={r.link[0]}>{r.link[1]}</Link>.</p></Prose>
        </DocSection>
      ))}
    </article>
  )
}
