import nodemailer from 'nodemailer';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const name = text(req.body?.name);
  const email = text(req.body?.email);
  const subject = text(req.body?.subject);
  const message = text(req.body?.message);

  if (
    name.length < 2 ||
    !emailPattern.test(email) ||
    subject.length < 3 ||
    message.length < 10 ||
    name.length > 100 ||
    email.length > 254 ||
    subject.length > 150 ||
    message.length > 5000
  ) {
    return res.status(400).json({ error: 'Invalid form values' });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return res.status(500).json({
      error: 'Email is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD to your Vercel environment variables, then redeploy.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"${name.replace(/[\r\n"]/g, '')}" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_EMAIL || 'sales@thevoltbrand.com',
      replyTo: email,
      subject: `Website contact: ${subject.replace(/[\r\n]/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr>
        <p>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact email failed:', error);
    return res.status(500).json({
      error: 'Gmail could not deliver the message. Check the Gmail App Password and server logs.',
    });
  }
}
