# Versionamento e distribuicao do Loccal UI

## Decisao de arquitetura

| Tema | Decisao | Motivo |
| --- | --- | --- |
| Pacote | `@loccal/ui` em `packages/ui` (workspace npm) | Um artefato instalavel por npm, pnpm, yarn e bun. |
| Fonte | Continua em `components/ui` e `lib` na raiz | O site de docs e o pacote usam o mesmo codigo; nao ha copia para divergir. O build compila essas pastas. |
| Formato | ESM + `.d.ts`, um arquivo por componente, diretiva `"use client"` preservada | Tree-shaking natural e compatibilidade com RSC (Next) e Vite. |
| Entradas | `exports` por subpath: `@loccal/ui/button`, `@loccal/ui/lib/utils`, `@loccal/ui/styles.css`. Sem barrel na raiz | Cada componente e uma entrada versionavel e nao puxa dependencias opcionais dos outros (recharts, xterm, cmdk). |
| `sideEffects` | `["**/*.css"]` | JS e livre de efeitos colaterais; so o CSS nao pode ser podado. |
| Estilos | `@loccal/ui/styles.css` (tokens, variantes `data-*`, utilitarios) com `@source "./dist"` | Tailwind 4 do app enxerga as classes do pacote sem configuracao. |
| Dependencias | `dependencies`: clsx, tailwind-merge, class-variance-authority. `peerDependencies`: react, react-dom, @base-ui/react, tailwindcss, tw-animate-css. Peers opcionais: cmdk, recharts, sonner, next-themes, react-day-picker, react-resizable-panels, input-otp, @xterm/* | O app instala so o que usa. |

Os modulos `lib/registry` e `lib/highlight` pertencem ao site e ficam fora do pacote.

## Como um app fixa versao

1. Instale uma versao exata (sem `^`):
   ```
   npm install @loccal/ui@0.1.0 --save-exact
   pnpm add @loccal/ui@0.1.0 --save-exact
   yarn add @loccal/ui@0.1.0 --exact
   bun add @loccal/ui@0.1.0 --exact
   ```
2. Importe por subpath e carregue o CSS uma vez:
   ```ts
   import "@loccal/ui/styles.css"
   import { Button } from "@loccal/ui/button"
   import { cn } from "@loccal/ui/lib/utils"
   ```
3. Atualize apenas quando quiser: leia o `CHANGELOG.md`, suba a versao, rode build e testes. Dentro da mesma major nada quebra.

Antes da primeira publicacao no npm, o app pode usar o tarball gerado por `npm pack` (`"@loccal/ui": "file:./vendor/loccal-ui-0.1.0.tgz"`). Depois da publicacao troque por `"@loccal/ui": "0.1.0"`.

## Regras de versao (semver rigoroso)

- `patch`: correcao sem mudar a API publica (props, variantes, nomes de export, classes de estilo contratuais).
- `minor`: adicao compativel: componente novo, prop opcional, variante nova, export novo.
- `major`: remover/renomear export ou prop, tornar prop obrigatoria, estreitar tipo, remover variante, mudar o comportamento de forma observavel.
- Evolucao e aditiva por padrao. Para substituir algo, adicione o novo, marque o antigo como `@deprecated` (JSDoc) e remova so na proxima major.
- Uma versao publicada nunca e alterada nem despublicada; correcoes saem em nova versao.

## Changelog por componente

Usamos changesets (`.changeset/`). Cada changeset tem uma linha por componente, prefixada com o nome:

```
---
"@loccal/ui": minor
---

button: nova variante `soft`
dialog: prop `onOpenChangeComplete`
```

`npx changeset version` consolida em `packages/ui/CHANGELOG.md`; o prefixo permite filtrar por componente. Alem disso, `contract/api.json` e o livro-razao por componente: cada modulo, export e prop traz `since` (a versao em que apareceu).

## Teste de contrato da API publica

`contract/api.json` e um snapshot extraido pelo compilador TypeScript (exports e props de cada modulo).

- `npm run contract --prefix packages/ui` (e `test`, e `prepack`) compara o codigo com o snapshot.
- Quebra (export/prop removido, opcional virando obrigatorio, tipo estreitado, nova prop obrigatoria) falha, a menos que exista um changeset `"@loccal/ui": major` pendente.
- Adicao compativel tambem falha ate o snapshot ser atualizado com `npm run contract:update --prefix packages/ui` (o diff do snapshot aparece no PR).
- Apos `changeset version`, `node packages/ui/scripts/contract.mjs stamp` troca `"since": "next"` pela versao liberada.

## Fluxo de release

```
npx changeset                              # descreve a mudanca (por componente)
npm run contract:update --prefix packages/ui   # se a API mudou
npx changeset version                      # sobe a versao e gera o CHANGELOG
node packages/ui/scripts/contract.mjs stamp # carimba since
npm run verify:pack --prefix packages/ui       # empacota e compila num projeto vazio
npm run build --prefix packages/ui && (cd packages/ui && npm pack)   # gera o tarball
```

A publicacao (`npm publish --access public` na pasta de cada pacote, com a conta dona do escopo `@loccal`) so deve ser feita com confirmacao explicita do responsavel. O workflow `.github/workflows/release.yml` publica via changesets apenas quando o segredo `NPM_TOKEN` existir.

## Verificacoes

- `npm test --prefix packages/ui`: contrato, exports e reescrita de imports.
- `npm run verify:pack --prefix packages/ui [-- --pm npm|pnpm|yarn|bun]`: `npm pack`, instalacao num projeto vazio, `tsc` consumindo `@loccal/ui/button`, `@loccal/ui/badge`, `@loccal/ui/lib/utils` e import ESM real no Node.

## Adicionando um componente

Crie `components/ui/<nome>.tsx` (imports internos como `@/lib/utils`), rode `npm run build --prefix packages/ui` e `npm run contract:update --prefix packages/ui`, adicione um changeset `minor`. O export `@loccal/ui/<nome>` e gerado sozinho.
