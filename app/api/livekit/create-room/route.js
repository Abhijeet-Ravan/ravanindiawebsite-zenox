import { NextResponse } from "next/server";

const LIVEKIT_ROOM_API = "https://app.snowie.ai/api/create-room/";

function cleanString(value) {
  return String(value || "").trim();
}

export async function POST(request) {
  try {
    const body = await request.json();

    const payload = {
      agent_code: cleanString(body.agent_code),
      provider: cleanString(body.provider) || "thunderemotionlite",
      schema_name: cleanString(body.schema_name),
    };

    if (!payload.agent_code) {
      return NextResponse.json(
        { success: false, message: "Missing agent_code." },
        { status: 400 },
      );
    }

    if (!payload.schema_name) {
      return NextResponse.json(
        { success: false, message: "Missing schema_name." },
        { status: 400 },
      );
    }

    const upstreamResponse = await fetch(LIVEKIT_ROOM_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const rawText = await upstreamResponse.text();
    let data = null;

    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    if (!upstreamResponse.ok) {
      console.error("LiveKit room upstream failed", {
        status: upstreamResponse.status,
        statusText: upstreamResponse.statusText,
        payload,
        data,
        rawText,
      });

      return NextResponse.json(
        {
          success: false,
          message:
            data?.message ||
            data?.error ||
            rawText ||
            "Room creation failed upstream.",
          upstreamStatus: upstreamResponse.status,
          upstreamData: data,
        },
        { status: upstreamResponse.status },
      );
    }

    return NextResponse.json(
      data ?? { success: false, message: "Empty response." },
    );
  } catch (error) {
    console.error("LiveKit room proxy failed", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unexpected error while creating room.",
      },
      { status: 500 },
    );
  }
}
