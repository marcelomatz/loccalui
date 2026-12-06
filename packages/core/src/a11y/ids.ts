let counter = 0
/** Id estavel por instancia (equivalente vanilla de useId). Nao usar para markup de servidor: os adaptadores usam o id nativo do framework. */
export function uid(prefix = "loccal"): string {
  counter += 1
  return `${prefix}-${counter.toString(36)}`
}
