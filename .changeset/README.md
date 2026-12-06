# Changesets

Toda mudanca em `packages/ui` (ou em `components/ui`/`lib`, que alimentam o pacote) precisa de um changeset:

```
npx @changesets/cli add
```

Formato do resumo (uma linha por componente afetado, para o changelog ficar por componente):

```
---
"@loccal/ui": minor
---

button: nova variante `soft`
```

- `patch`: correcao sem mudar a API publica.
- `minor`: adicao compativel (componente, prop opcional, variante nova).
- `major`: qualquer mudanca incompativel (o teste de contrato exige este tipo quando detecta quebra).

Detalhes em `packages/ui/docs/VERSIONING.md`.
