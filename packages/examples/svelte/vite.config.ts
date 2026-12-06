import { svelte } from "../../vite-plugins.ts"
import { base } from "../vite.base.ts"
export default base(import.meta.dirname, { plugins: [svelte()] })
