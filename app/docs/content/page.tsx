import { DocHeader, DocSection, Prose } from "@/components/site/doc-page"
import { DoDont, TokenTable } from "@/components/site/ds"

export const metadata = { title: "Voz e conteúdo" }

export default function ContentPage() {
  return (
    <article className="max-w-4xl">
      <DocHeader eyebrow="Design system" title="Voz e conteúdo" description="O Loccal UI fala como um colega técnico competente: direta, calma e precisa. Este guia vale para pt-BR, en-US e es-ES." />
      <DocSection title="Voz" className="pt-0">
        <TokenTable
          head={["Traço", "Significa", "Evite"]}
          rows={[
            ["Direta", "Diz o que aconteceu e o que fazer, na ordem.", "Rodeios, “Oops!”, pedidos de desculpa vagos"],
            ["Precisa", "Nomes reais, números reais, o objeto afetado.", "“Algo deu errado”"],
            ["Calma", "Mesmo em erro grave: sem caixa-alta, sem exclamações.", "Alarmismo, humor em erros"],
            ["Respeitosa", "Trata a pessoa como capaz. Fala de “você”.", "Condescendência, jargão sem explicação"],
          ]}
        />
      </DocSection>
      <DocSection title="Regras de escrita">
        <Prose>
          <p><strong>Verbo primeiro em ações:</strong> “Criar workspace”, “Excluir projeto”, não “Sim” ou “OK”. O botão confirma exatamente o que acontece.</p>
          <p><strong>Frases curtas, voz ativa, uma ideia por frase.</strong> Rótulos em caixa de frase (só a primeira palavra maiúscula, exceto nomes próprios). Sem ponto final em rótulos, botões e títulos; com ponto em frases completas.</p>
          <p><strong>Erros</strong> respondem três perguntas: o que houve, o que não foi afetado, o que fazer. <strong>Vazios</strong> explicam por que está vazio e oferecem a próxima ação.</p>
          <p><strong>Sem emojis</strong> e sem exclamações. Siglas só se o público as conhece; na primeira vez, por extenso. Números usam o formato do idioma (1.234,5 em pt-BR e es-ES; 1,234.5 em en-US), datas e horas via <code>Intl</code>.</p>
          <p><strong>Termos fixos:</strong> workspace, projeto, comando, painel, aba. Um conceito, um nome, nos três idiomas.</p>
        </Prose>
        <DoDont doText="“Não foi possível salvar. Seus dados continuam neste dispositivo. Tentar de novo”" dontText="“Oops! Algo deu errado :( Por favor, tente novamente mais tarde!!”" />
      </DocSection>
      <DocSection title="i18n na prática">
        <Prose>
          <p>Todo texto visível vem de props <code>labels</code> do componente, com padrão nos três idiomas. Nunca concatene frases: use mensagens com parâmetros (<code>{"{n}"}</code>) e plural por idioma. Reserve espaço para textos 30% maiores e nunca embuta texto em imagens. Em es-ES use tratamento de tú e vocabulário neutro; em en-US, inglês americano.</p>
        </Prose>
        <TokenTable
          head={["Situação", "pt-BR", "en-US", "es-ES"]}
          rows={[
            ["Salvar", "Salvar", "Save", "Guardar"],
            ["Cancelar", "Cancelar", "Cancel", "Cancelar"],
            ["Excluir", "Excluir", "Delete", "Eliminar"],
            ["Tentar de novo", "Tentar de novo", "Try again", "Reintentar"],
            ["Sem resultados", "Nada encontrado", "Nothing found", "Sin resultados"],
            ["Carregando", "Carregando", "Loading", "Cargando"],
          ]}
        />
      </DocSection>
    </article>
  )
}
