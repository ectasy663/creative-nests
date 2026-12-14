import { NextResponse } from 'next/server'
import { saveSubmission } from '@/lib/db'
import nodemailer from 'nodemailer'

// Escape user input before putting it into the notification email's HTML
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || '').trim()
    const subject = String(body.subject || '').trim()
    const message = String(body.message || '').trim()

    if (!name || !message || (!email && !phone)) {
      return NextResponse.json({ error: 'Name, a message, and an email or phone number are required' }, { status: 400 })
    }
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 })
    }
    if (phone && phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ error: 'Please enter a valid phone number' }, { status: 400 })
    }

    // Save locally
    const submission = saveSubmission({ name, email, phone, subject: subject || 'No Subject', message })

    // Attempt to send email
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: process.env.SMTP_USER || '"WexLogic Contact Form" <noreply@wexlogic.com>',
        to: 'info@wexlogic.com',
        ...(email ? { replyTo: email } : {}),
        subject: `New Lead: ${subject || 'No Subject'} - from ${name}`,
        text: `Name: ${name}\nEmail: ${email || '-'}\nPhone: ${phone || '-'}\n\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
               <p><strong>Email:</strong> ${escapeHtml(email || '-')}</p>
               <p><strong>Phone:</strong> ${escapeHtml(phone || '-')}</p>
               <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`,
      })
    } catch (emailErr) {
      console.error('Nodemailer error (but saved locally):', emailErr)
      // We don't fail the request if email sending fails, as we still saved it locally
    }

    return NextResponse.json({ success: true, submission })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 })
  }
}
