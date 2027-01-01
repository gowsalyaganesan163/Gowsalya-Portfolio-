import { NextRequest, NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot
  startedAt?: number; // Minimum human fill-time spam guard
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    // 1. Spam protection: honeypot & instant bot submission check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
    if (typeof body.startedAt === 'number' && Date.now() - body.startedAt < 1500) {
      return NextResponse.json(
        { error: 'Please wait a moment before submitting the form.' },
        { status: 400 },
      );
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim();
    const message = (body.message ?? '').trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields (name, email, subject, message) are required.' },
        { status: 400 },
      );
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 },
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters.' },
        { status: 400 },
      );
    }

    // 2. Real delivery via Resend (RESEND_API_KEY) or Formspree (FORMSPREE_ENDPOINT)
    const resendKey = process.env.RESEND_API_KEY;
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'gowsalyaganesan163@gmail.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return NextResponse.json(
          { error: `Email service error: ${errText.slice(0, 140)}` },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, provider: 'resend' }, { status: 200 });
    }

    if (formspreeEndpoint) {
      const fsRes = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!fsRes.ok) {
        return NextResponse.json(
          { error: 'Formspree rejected the submission. Please check FORMSPREE_ENDPOINT.' },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, provider: 'formspree' }, { status: 200 });
    }

    return NextResponse.json(
      {
        error:
          'Email delivery is not configured yet. Add RESEND_API_KEY (or FORMSPREE_ENDPOINT) to your environment variables.',
      },
      { status: 503 },
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
