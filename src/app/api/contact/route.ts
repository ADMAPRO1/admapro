import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string; // honeypot
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const subject = (body.subject || "").trim();
  const message = (body.message || "").trim();
  const company = (body.company || "").trim();

  // Honeypot: silently accept to avoid tipping off bots
  if (company) {
    return NextResponse.json({ ok: true });
  }

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Please provide a valid name." }, { status: 400 });
  }
  if (!email || !isValidEmail(email) || email.length > 160) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }
  if (!subject || subject.length > 120) {
    return NextResponse.json({ error: "Please select a subject." }, { status: 400 });
  }
  if (!message || message.length < 20 || message.length > 2000) {
    return NextResponse.json(
      { error: "Please provide a message between 20 and 2000 characters." },
      { status: 400 }
    );
  }

  // Log the inquiry server-side. In production, connect this to an email
  // service (e.g. Resend, Formspree, Netlify Forms) or a database.
  console.log("[CONTACT_INQUIRY]", {
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
