import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { formatContactEmail } from '@/lib/contactEmail';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      company,
      role,
      message,
      buildWindow,
      ownerSponsor,
      oversightHeadache,
    } = body;

    // Basic validation
    if (!firstName || !lastName || !email || !company) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const emailText = formatContactEmail({
      firstName,
      lastName,
      email,
      company,
      role,
      message,
      buildWindow,
      ownerSponsor,
      oversightHeadache,
    });

    // Log to console (always, visible in Vercel function logs)
    console.log('New 2027 pilot application:', {
      name: `${firstName} ${lastName}`,
      email,
      company,
      role,
      buildWindow,
      ownerSponsor,
      oversightHeadache,
      message,
      receivedAt: new Date().toISOString(),
    });

    // Send email via Resend
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'Pipe-Up <noreply@pipe-up.ca>',
      to: process.env.CONTACT_TO_EMAIL,
      subject: `2027 pilot application: ${firstName} ${lastName} at ${company}`,
      text: emailText,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
