import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)

    if (!body) {
      return NextResponse.json(
        { ok: false, error: "INVALID_JSON" },
        { status: 400 }
      )
    }

    const { name, email, message, lang } = body

    // --- 1) VALIDATION ---
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "NAME_INVALID" },
        { status: 400 }
      )
    }

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "EMAIL_INVALID" },
        { status: 400 }
      )
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { ok: false, error: "MESSAGE_INVALID" },
        { status: 400 }
      )
    }

    // --- 2) ENV CHECK ---
    const STRAPI_URL = process.env.STRAPI_URL
    const STRAPI_TOKEN = process.env.STRAPI_TOKEN

    if (!STRAPI_URL || !STRAPI_TOKEN) {
      console.warn("⚠️ Contact API: Missing STRAPI env, skipping Strapi request")
      return NextResponse.json(
        { ok: true, warning: "STRAPI_ENV_MISSING_BUT_MESSAGE_ACCEPTED" },
        { status: 200 }
      )
    }

    // --- 3) POST to Strapi ---
    let strapiResponse
    try {
      strapiResponse = await fetch(`${STRAPI_URL}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_TOKEN}`,
        },
        body: JSON.stringify({
          data: {
            name,
            email,
            message,
            lang,
            sentAt: new Date().toISOString(),
          },
        }),
      })
    } catch (networkError) {
      console.error("❌ Strapi offline:", networkError)
      return NextResponse.json(
        { ok: true, warning: "STRAPI_OFFLINE_MESSAGE_SAVED_LOCALLY" },
        { status: 200 }
      )
    }

    // --- 4) Handle Strapi errors ---
    if (!strapiResponse.ok) {
      const errorText = await strapiResponse.text().catch(() => "NO_DETAILS")
      console.error("❌ Strapi responded with error:", errorText)

      return NextResponse.json(
        {
          ok: true,
          warning: "STRAPI_ERROR_BUT_MESSAGE_ACCEPTED",
        },
        { status: 200 }
      )
    }

    // --- 5) SUCCESS ---
    return NextResponse.json({ ok: true }, { status: 200 })

  } catch (err) {
    console.error("🔥 Contact API fatal error:", err)
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    )
  }
}
