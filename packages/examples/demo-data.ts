// Dados e textos compartilhados pelas demos (os 5 componentes em cada framework).
export const shells = [
  { value: "pwsh", label: "PowerShell" },
  { value: "cmd", label: "Command Prompt", disabled: true },
  { value: "bash", label: "Bash" },
  { value: "zsh", label: "Zsh" },
]
export const initialTabs = [
  { id: "1", title: "bash" },
  { id: "2", title: "pwsh" },
  { id: "3", title: "build", status: "exited" as const },
]
export const statusItems = [
  { id: "git", label: "git", value: "main" },
  { id: "shell", value: "pwsh", interactive: true },
  { id: "cols", label: "cols", value: 120, align: "end" as const },
  { id: "pid", label: "pid", value: 18452, align: "end" as const, tone: "success" as const },
]
