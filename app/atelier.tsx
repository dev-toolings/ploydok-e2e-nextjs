"use client"
import { useRef, useState } from "react"
import { Device, type View } from "./device"
import {
  initial,
  money,
  space,
  type Model,
  type Quote,
  type Selection,
} from "./data"

const views: View[] = ["ouvert", "dos", "profil"]
const labels = {
  ouvert: "Vue de face",
  dos: "Vue de dos",
  profil: "Vue de profil",
}
const shapes = {
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  reset: "M4 10a8 8 0 1 1 .8 6M4 4v6h6",
  next: "M4 12h16m-7-7 7 7-7 7",
  close: "m6 6 12 12M6 18 18 6",
  down: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
}
function Icon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  )
}

export function Atelier({ models, first }: { models: Model[]; first: Quote }) {
  const [picked, setPicked] = useState<Selection>(initial(models[0]))
  const [quote, setQuote] = useState(first)
  const [view, setView] = useState<View>("ouvert")
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const previous = useRef<AbortController | null>(null)
  const compare = useRef<HTMLDialogElement>(null)
  const zoom = useRef<HTMLDialogElement>(null)
  const model = models.find((m) => m.id === picked.model)!
  const finish = model.finishes.find((f) => f.id === picked.finish)!
  const title = model.name + " " + model.inch + "″"
  const total = money(quote.total)

  async function change(patch: Partial<Selection>) {
    const next = { ...picked, ...patch }
    setPicked(next)
    previous.current?.abort()
    const active = new AbortController()
    previous.current = active
    setPending(true)
    setFailed(false)
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: active.signal,
        body: JSON.stringify(next),
      })
      if (!res.ok) throw Error()
      const nextQuote: Quote = await res.json()
      if (!active.signal.aborted) setQuote(nextQuote)
    } catch {
      if (!active.signal.aborted) setFailed(true)
    } finally {
      if (!active.signal.aborted) setPending(false)
    }
  }

  const breakdown = [
    [title, money(quote.base)],
    ["Finition " + finish.name, "Incluse"],
    [
      space(picked.memory) + " de mémoire",
      quote.memoryExtra ? "+" + money(quote.memoryExtra) : "Inclus",
    ],
    [
      "SSD de " + space(picked.storage),
      quote.storageExtra ? "+" + money(quote.storageExtra) : "Inclus",
    ],
  ]
  const receipt = [
    "Atelier Mac",
    "Estimation de démonstration",
    "",
    ...breakdown.map((row) => row.join("    ")),
    "",
    "Total TTC    " + total,
  ].join("\n")
  const angles = (
    <div className="views" role="group" aria-label="Angle de vue">
      {views.map((v) => (
        <button
          type="button"
          aria-label={labels[v]}
          title={labels[v]}
          key={v}
          aria-pressed={view === v}
          onClick={() => setView(v)}
        >
          <Device view={v} finish={finish} />
        </button>
      ))}
    </div>
  )
  return (
    <>
      <header>
        <div className="bar">
          <div className="brand">
            <svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
              <rect x="1" y="1" width="62" height="62" rx="17" fill="#17181a" />
              <path
                fill="#fff"
                d="M11 47 28 15h8L19 47zm22-18 5-9 16 27h-9L34 29zm-3 6h7l4 7H26z"
              />
            </svg>
            Atelier Mac
          </div>
          <button
            className="reset"
            onClick={() => {
              setView("ouvert")
              void change(initial(models[0]))
            }}
          >
            <Icon name="reset" />
            Réinitialiser
          </button>
        </div>
      </header>
      <main>
        <section aria-label="Aperçu de la configuration" className="gallery">
          <div
            className="stage"
            style={{
              background:
                "linear-gradient(142deg, " + finish.hex + "38, #f8f9fb 78%)",
            }}
          >
            <span className="legend">
              {title} <b>·</b> {finish.name}
            </span>
            <button
              type="button"
              className="circle expand"
              aria-label="Agrandir l’aperçu"
              onClick={() => zoom.current?.showModal()}
            >
              <Icon name="expand" />
            </button>
            <div
              className="hero"
              style={{ width: model.inch === 13 ? "90%" : "98%" }}
              role="img"
              aria-label={title + " " + finish.name + ", " + labels[view]}
            >
              <Device finish={finish} view={view} />
            </div>
          </div>
          {angles}
        </section>
        <section className="form" aria-labelledby="product">
          <div className="kicker">CONFIGURATEUR</div>
          <h1 id="product">{model.name}</h1>
          <p className="specs">
            Puce Apple {model.chip} <span>·</span> Écran Liquid Retina{" "}
            <span>·</span> {model.weight}
          </p>
          <fieldset>
            <legend>Taille de l’écran</legend>
            <div className="options">
              {models.map((m) => (
                <button
                  key={m.id}
                  aria-pressed={m.id === picked.model}
                  onClick={() => void change({ model: m.id })}
                >
                  {m.inch} pouces
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>
              Finition <span className="chosen">{finish.name}</span>
            </legend>
            <div className="colors">
              {model.finishes.map((f) => (
                <button
                  className="swatch"
                  key={f.id}
                  title={f.name}
                  aria-label={f.name}
                  aria-pressed={f.id === finish.id}
                  onClick={() => void change({ finish: f.id })}
                >
                  <span style={{ backgroundColor: f.hex }} />
                </button>
              ))}
            </div>
          </fieldset>
          {(["memory", "storage"] as const).map((field) => (
            <fieldset key={field}>
              <legend>
                {field === "memory" ? "Mémoire unifiée" : "Stockage SSD"}
              </legend>
              <div className="options">
                {model[field].map((o) => (
                  <button
                    key={o.gb}
                    aria-pressed={picked[field] === o.gb}
                    onClick={() => void change({ [field]: o.gb })}
                  >
                    {space(o.gb)}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="priceRow">
            <div aria-live="polite">
              <div className="price" data-testid="price">
                {pending ? "Calcul…" : failed ? "Indisponible" : total}
              </div>
              <div className="caption">Prix simulé TTC</div>
            </div>
            {failed ? (
              <button className="primary" onClick={() => void change({})}>
                Réessayer
              </button>
            ) : (
              <button
                className="primary"
                disabled={pending}
                aria-busy={pending}
                onClick={() => compare.current?.showModal()}
              >
                {pending ? <span className="spinner" /> : <Icon name="next" />}
                Ma configuration
              </button>
            )}
          </div>
          {failed && (
            <p role="alert">
              Le calcul du prix est indisponible. Réessayez dans un instant.
            </p>
          )}
        </section>
      </main>
      <footer>
        Projet de démonstration indépendant. Prix fictifs, aucun achat possible.
      </footer>
      <dialog aria-label="Ma configuration" ref={compare} className="receipt">
        <button
          className="circle close"
          aria-label="Fermer"
          onClick={() => compare.current?.close()}
        >
          <Icon name="close" />
        </button>
        <h2>Ma configuration</h2>
        <div className="summaryDevice">
          <Device view="ouvert" finish={finish} />
        </div>
        <dl>
          {breakdown.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="total">
            <dt>Total TTC</dt>
            <dd>{total}</dd>
          </div>
        </dl>
        <a
          className="primary"
          download="atelier-mac.txt"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(receipt)}
        >
          <Icon name="down" />
          Télécharger le récapitulatif
        </a>
        <p className="caption">Simulation sans engagement</p>
      </dialog>
      <dialog aria-label="Aperçu agrandi" ref={zoom} className="zoom">
        <button
          className="circle close"
          aria-label="Fermer l’aperçu"
          onClick={() => zoom.current?.close()}
        >
          <Icon name="close" />
        </button>
        <div className="large">
          <Device view={view} finish={finish} />
        </div>
        {angles}
      </dialog>
    </>
  )
}
