// Textos canonicos dos padroes de interface em pt-BR, en-US e es-ES.
// Usados nas demos de /docs/patterns e como referencia de tom (ver /docs/content).
import type { Locale } from "./i18n-core"

export type PatternCopy = {
  form: { title: string; name: string; email: string; submit: string; errRequired: string; errEmail: string; saved: string; summary: (n: number) => string }
  states: { emptyTitle: string; emptyBody: string; emptyAction: string; loading: string; errorTitle: string; errorBody: string; retry: string }
  destructive: { trigger: string; title: string; body: string; cancel: string; confirm: string; done: string; typeToConfirm: string }
  toast: { saved: string; undo: string; failed: string }
  search: { label: string; placeholder: string; empty: (q: string) => string; hint: string }
  shortcuts: { title: string; items: { keys: string[]; label: string }[] }
}

const pt: PatternCopy = {
  form: { title: "Novo workspace", name: "Nome", email: "E-mail de contato", submit: "Criar workspace", errRequired: "Informe o nome do workspace.", errEmail: "Use um e-mail válido, como nome@empresa.com.", saved: "Workspace criado", summary: (n) => (n === 1 ? "1 campo precisa de atenção" : `${n} campos precisam de atenção`) },
  states: { emptyTitle: "Nenhum projeto ainda", emptyBody: "Crie um projeto ou importe um repositório existente.", emptyAction: "Novo projeto", loading: "Carregando projetos", errorTitle: "Não foi possível carregar os projetos", errorBody: "Verifique a conexão e tente de novo. Seus dados não foram alterados.", retry: "Tentar de novo" },
  destructive: { trigger: "Excluir projeto", title: "Excluir “Atelier Nord”?", body: "Deploys, domínios e variáveis serão removidos permanentemente. Esta ação não pode ser desfeita.", cancel: "Cancelar", confirm: "Excluir projeto", done: "Projeto excluído", typeToConfirm: "Digite o nome do projeto para confirmar" },
  toast: { saved: "Alterações salvas", undo: "Desfazer", failed: "Não foi possível salvar" },
  search: { label: "Buscar comandos", placeholder: "Buscar comandos e arquivos", empty: (q) => `Nada encontrado para “${q}”`, hint: "Tente outro termo ou use menos palavras." },
  shortcuts: { title: "Atalhos", items: [{ keys: ["Ctrl", "K"], label: "Abrir busca" }, { keys: ["Ctrl", "S"], label: "Salvar" }, { keys: ["Esc"], label: "Fechar" }, { keys: ["?"], label: "Ver atalhos" }] },
}

const en: PatternCopy = {
  form: { title: "New workspace", name: "Name", email: "Contact email", submit: "Create workspace", errRequired: "Enter a workspace name.", errEmail: "Use a valid email, like name@company.com.", saved: "Workspace created", summary: (n) => (n === 1 ? "1 field needs attention" : `${n} fields need attention`) },
  states: { emptyTitle: "No projects yet", emptyBody: "Create a project or import an existing repository.", emptyAction: "New project", loading: "Loading projects", errorTitle: "Couldn't load projects", errorBody: "Check your connection and try again. Your data wasn't changed.", retry: "Try again" },
  destructive: { trigger: "Delete project", title: "Delete “Atelier Nord”?", body: "Deploys, domains and variables will be permanently removed. This can't be undone.", cancel: "Cancel", confirm: "Delete project", done: "Project deleted", typeToConfirm: "Type the project name to confirm" },
  toast: { saved: "Changes saved", undo: "Undo", failed: "Couldn't save" },
  search: { label: "Search commands", placeholder: "Search commands and files", empty: (q) => `Nothing found for “${q}”`, hint: "Try another term or fewer words." },
  shortcuts: { title: "Shortcuts", items: [{ keys: ["Ctrl", "K"], label: "Open search" }, { keys: ["Ctrl", "S"], label: "Save" }, { keys: ["Esc"], label: "Close" }, { keys: ["?"], label: "Show shortcuts" }] },
}

const es: PatternCopy = {
  form: { title: "Nuevo workspace", name: "Nombre", email: "Correo de contacto", submit: "Crear workspace", errRequired: "Escribe el nombre del workspace.", errEmail: "Usa un correo válido, como nombre@empresa.com.", saved: "Workspace creado", summary: (n) => (n === 1 ? "1 campo necesita atención" : `${n} campos necesitan atención`) },
  states: { emptyTitle: "Aún no hay proyectos", emptyBody: "Crea un proyecto o importa un repositorio existente.", emptyAction: "Nuevo proyecto", loading: "Cargando proyectos", errorTitle: "No se pudieron cargar los proyectos", errorBody: "Revisa la conexión e inténtalo de nuevo. Tus datos no cambiaron.", retry: "Reintentar" },
  destructive: { trigger: "Eliminar proyecto", title: "¿Eliminar “Atelier Nord”?", body: "Los despliegues, dominios y variables se eliminarán de forma permanente. No se puede deshacer.", cancel: "Cancelar", confirm: "Eliminar proyecto", done: "Proyecto eliminado", typeToConfirm: "Escribe el nombre del proyecto para confirmar" },
  toast: { saved: "Cambios guardados", undo: "Deshacer", failed: "No se pudo guardar" },
  search: { label: "Buscar comandos", placeholder: "Buscar comandos y archivos", empty: (q) => `Sin resultados para “${q}”`, hint: "Prueba otro término o menos palabras." },
  shortcuts: { title: "Atajos", items: [{ keys: ["Ctrl", "K"], label: "Abrir búsqueda" }, { keys: ["Ctrl", "S"], label: "Guardar" }, { keys: ["Esc"], label: "Cerrar" }, { keys: ["?"], label: "Ver atajos" }] },
}

export const patternCopy: Record<Locale, PatternCopy> = { "pt-BR": pt, "en-US": en, "es-ES": es }
