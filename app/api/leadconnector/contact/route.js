import { NextResponse } from "next/server";

const LEADCONNECTOR_CONTACT_UPSERT_URL =
  "https://services.leadconnectorhq.com/contacts/upsert";

// Hardcoded because the current implementation requirement asks for it.
// Keep this file server-side only. Do not move this value into a client component.
const LEADCONNECTOR_AUTHORIZATION =
  "Bearer pit-c2a09021-c261-454b-a59b-a1ae5c5b2671";
const LEADCONNECTOR_LOCATION_ID = "kkocKUmDh2s47Owdg9A8";

function cleanString(value) {
  return String(value || "").trim();
}

function isValidPhone(phone) {
  return /^[+()\-\s0-9]{7,20}$/.test(phone);
}

export async function POST(request) {
  try {
    const body = await request.json();

    const name = cleanString(body.name);
    const phone = cleanString(body.phone);

    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (!phone) {
      return NextResponse.json(
        { error: "Phone number is required." },
        { status: 400 },
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 },
      );
    }

    const leadConnectorPayload = {
      locationId: LEADCONNECTOR_LOCATION_ID,
      name,
      phone,
      source: "India Website",
      tags: ["india_website_lead"],
    };

    const response = await fetch(LEADCONNECTOR_CONTACT_UPSERT_URL, {
      method: "POST",
      headers: {
        Authorization: LEADCONNECTOR_AUTHORIZATION,
        Version: "2023-02-21",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadConnectorPayload),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Failed to save contact.",
          details: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json({
      ok: true,
      contact: data,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Unexpected error while saving contact." },
      { status: 500 },
    );
  }
}
