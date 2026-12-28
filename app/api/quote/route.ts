import { estimate } from "../../services"

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return Response.json({ error: "json_required" }, { status: 415 })
  const body = await request.json().catch(() => null)
  if (!body) return Response.json({ error: "invalid_input" }, { status: 400 })
  try {
    return Response.json(await estimate(body), {
      headers: { "Cache-Control": "no-store" },
    })
  } catch (error) {
    const status = Number((error as Error).message)
    if ([400, 413, 422].includes(status))
      return Response.json({ error: "invalid_selection" }, { status })
    return Response.json({ error: "quote_unavailable" }, { status: 503 })
  }
}
