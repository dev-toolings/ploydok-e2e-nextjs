import { Atelier } from "./atelier"
import { initial } from "./data"
import { catalog, estimate } from "./services"

export const dynamic = "force-dynamic"

export default async function Index() {
  const models = await catalog()
  const quote = await estimate(initial(models[0]))
  return <Atelier models={models} first={quote} />
}
