import { NextResponse } from "next/server";
import { db } from "@/db";
import { quoteRequests } from "@/db/schema";

export const dynamic = "force-dynamic";

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string").map((s) => s.slice(0, 80)).slice(0, 10)
    : [];
  const data = {
    services,
    serviceLocation: str(body.serviceLocation, 120),
    vehicle: str(body.vehicle, 200),
    firstName: str(body.firstName, 100),
    lastName: str(body.lastName, 100),
    phone: str(body.phone, 40),
    email: str(body.email, 200),
    smsOk: body.smsOk === true,
    street: str(body.street, 200),
    city: str(body.city, 100),
    zip: str(body.zip, 20),
    referral: str(body.referral, 300),
    description: str(body.description, 3000),
    consent: body.consent === true,
  };

  const required = ["serviceLocation", "firstName", "lastName", "phone", "email", "street", "city", "zip", "referral"] as const;
  const missing = required.filter((k) => !data[k]);
  if (missing.length || !data.consent) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    const [row] = await db.insert(quoteRequests).values(data).returning({ id: quoteRequests.id });
    return NextResponse.json({ ok: true, id: row.id });
  } catch (err) {
    console.error("quote insert failed", err);
    return NextResponse.json({ error: "We couldn't save your request. Please call us instead." }, { status: 500 });
  }
}
