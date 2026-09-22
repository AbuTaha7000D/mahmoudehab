import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const formEndpoint = process.env.FORMSPREE_FORM_ID
      ? `https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}`
      : 'https://formspree.io/f/mzzjknob';

    const response = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        subject: subject || 'Portfolio contact',
        message,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'The message could not be sent. Please try again.' },
        { status: response.status }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json(
      { error: 'Unexpected error sending message.' },
      { status: 500 }
    );
  }
}
