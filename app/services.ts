import type { Model, Quote, Selection } from "./data"

export async function catalog(): Promise<Model[]> {
  const url = new URL("/v1/catalog", process.env.CATALOG_ORIGIN)
  const res = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(3500),
  })
  if (!res.ok) throw Error("Catalogue indisponible")
  const data = await res.json()
  if (!data.simulated || data.currency !== "EUR" || !data.models?.length)
    throw Error("Catalogue vide")
  return data.models
}

export async function estimate(selection: Selection): Promise<Quote> {
  const url = new URL("/v1/quote", process.env.QUOTE_ORIGIN)
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(selection),
    signal: AbortSignal.timeout(4500),
    redirect: "error",
    cache: "no-store",
  })
  if (!res.ok) throw Error(String(res.status))
  return res.json()
}
