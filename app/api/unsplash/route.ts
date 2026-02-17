import { NextResponse } from "next/server"

const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("query") || "crowdfunding"
  const page = searchParams.get("page") || "1"
  const perPage = searchParams.get("per_page") || "10"

  if (!UNSPLASH_ACCESS_KEY) {
    console.error("Unsplash API key is not configured")
    return NextResponse.json({ error: "Unsplash API key is not configured" }, { status: 500 })
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      },
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Unsplash API responded with status ${response.status}: ${errorText}`)
      throw new Error(`Unsplash API responded with status ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Unsplash API error:", error instanceof Error ? error.message : String(error))
    return NextResponse.json({ error: "Failed to fetch images from Unsplash" }, { status: 500 })
  }
}
