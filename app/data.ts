export type Finish = { id: string; name: string; hex: string }
export type Option = { gb: number; extra: number }
export type Model = {
  id: string
  name: string
  chip: string
  inch: number
  weight: string
  base: number
  finishes: Finish[]
  memory: Option[]
  storage: Option[]
}
export type Selection = {
  model: string
  finish: string
  memory: number
  storage: number
}
export type Quote = Selection & {
  base: number
  memoryExtra: number
  storageExtra: number
  total: number
  currency: "EUR"
  simulated: true
}
export const money = (cents: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(cents / 100)
export const space = (gb: number) => (gb === 1024 ? "1 To" : gb + " Go")
export function initial(model: Model): Selection {
  return {
    model: model.id,
    finish: model.finishes[0].id,
    memory: model.memory[0].gb,
    storage: model.storage[0].gb,
  }
}
