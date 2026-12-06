---
"@loccal/ui": minor
---

code-editor: identacao completa. Tab e Shift+Tab em varias linhas, Ctrl/Cmd+] e [, Enter que aumenta o nivel depois de `{`, `[`, `(` ou de tag HTML aberta (e abre o bloco entre `{}` e `<tag></tag>`), Backspace por nivel de identacao e unidade deduzida do arquivo (tab em Go e Makefile; senao tabs, 2 ou 4 espacos). Nova prop `indent`; `tabSize` passa a acompanhar a unidade. Novo `@loccal/ui/lib/indent` com `indentUnit`, `tabEdit`, `enterEdit` e `backspaceEdit`
