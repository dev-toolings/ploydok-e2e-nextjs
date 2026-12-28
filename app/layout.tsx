import type { Metadata } from "next"
import "@fontsource-variable/inter/index.css"
import "./style.css"

export const metadata: Metadata = {
  title: "Atelier Mac | Configurer un MacBook Air",
  description:
    "Sélectionnez la taille, la finition et les capacités de votre MacBook Air. Une simulation locale, sans achat.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
