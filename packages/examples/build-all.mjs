// Compila os 4 exemplos (valida imports, aliases e o markup de cada demo).
import { execFileSync } from "node:child_process"
for (const t of ["html", "react", "vue", "svelte"]) {
  execFileSync("node", ["../node_modules/vite/bin/vite.js", "build", "--config", `${t}/vite.config.ts`], { stdio: "inherit", cwd: import.meta.dirname })
}
