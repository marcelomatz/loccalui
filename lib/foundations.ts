// Indice do design system: fundamentos e guias. Usado pela navegacao lateral, pelo indice e pelos testes.
export type FoundationItem = { slug: string; title: string; description: string }

export const foundations: FoundationItem[] = [
  { slug: "principles", title: "Princípios", description: "As decisões que orientam toda escolha de interface no Loccal UI." },
  { slug: "color", title: "Cor", description: "Paleta semântica, escalas, acentos e contraste verificado por script." },
  { slug: "typography", title: "Tipografia", description: "Famílias, escala, pesos e números tabulares." },
  { slug: "spacing", title: "Espaçamento e grid", description: "Escala de 4px, ritmo e grade de layout." },
  { slug: "radius", title: "Raio", description: "Um raio de referência e a escala derivada dele." },
  { slug: "elevation", title: "Elevação e bordas", description: "Três níveis de superfície e hairlines de 1px." },
  { slug: "motion", title: "Movimento", description: "Durações, curvas e comportamento com movimento reduzido." },
  { slug: "iconography", title: "Iconografia", description: "Ícones próprios, tamanhos e uso." },
  { slug: "density", title: "Densidade", description: "Web confortável versus desktop compacto e o cromo fixo da janela." },
  { slug: "z-index", title: "Camadas (z-index)", description: "Escala única de empilhamento." },
  { slug: "responsive", title: "Layout responsivo", description: "Breakpoints e regras de adaptação." },
]

export const guides = [
  { href: "/docs/accessibility", title: "Acessibilidade", description: "Guia, checklist por componente e testes automatizados." },
  { href: "/docs/patterns", title: "Padrões de interface", description: "Formulários, tabelas, navegação, feedback, notificações, confirmação, busca, onboarding e atalhos." },
  { href: "/docs/content", title: "Voz e conteúdo", description: "Como o Loccal UI escreve, em pt-BR, en-US e es-ES." },
  { href: "/docs/governance", title: "Governança", description: "Critérios de aceite, depreciação e status por componente." },
  { href: "/docs/design-resources", title: "Recursos para designers", description: "Tokens para Figma e visão geral de componentes com anatomia e estados." },
]
