# Changelog

Gerado por changesets a cada release. Entradas prefixadas pelo nome do componente.

## 0.5.0

### Minor

- code-editor: identacao completa. Tab e Shift+Tab em varias linhas, Ctrl/Cmd+] e [, Enter que aumenta o nivel depois de `{`, `[`, `(` ou de tag HTML aberta (e abre o bloco entre `{}` e `<tag></tag>`), Backspace por nivel de identacao e unidade deduzida do arquivo (tab em Go e Makefile; senao tabs, 2 ou 4 espacos). Nova prop `indent`; `tabSize` passa a acompanhar a unidade. Novo `@loccal/ui/lib/indent` com `indentUnit`, `tabEdit`, `enterEdit` e `backspaceEdit`

## 0.4.0

### Minor

- code-editor: componente novo. Editor de codigo sem dependencias (textarea sobre a camada colorida de `code-view`), com numeracao, Tab, indentacao automatica, `onSave` (Ctrl/Cmd+S), `readOnly`, linha inicial e fonte configuravel

## 0.3.0

### Minor

- file-type-icon: componente novo. Icones de arquivo por linguagem e formato (HTML, CSS, JS, TS, Go, Rust, C, C++, Python, Java e dezenas de outros), por extensao ou nome completo
- code-view: componente novo. Visualizador de codigo com realce de sintaxe proprio, numeracao de linhas, quebra opcional e virtualizacao para arquivos grandes
- file-tree: arquivos passam a usar os icones de `file-type-icon`
- core: `tokenize`, `tokenizeLinesOf`, `highlightToHtml`, `languageForFile`, `fileIconFor` e `fileIconSvg` (0.1.1)

## 0.2.0

### Minor

- icons: biblioteca de icones propria (262 icones, 14 categorias), `LoccalIcon`, `loccalIcon(nome, tamanho)` e nomes alternativos em `icons-compat`
- split-button: componente novo
- number-field: componente novo
- data-table: componente novo
- log-panel: componente novo
