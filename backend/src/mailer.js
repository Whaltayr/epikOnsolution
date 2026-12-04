import nodemailer from 'nodemailer'

const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, MAIL_TO } = process.env

const transport = SMTP_HOST
  ? nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), auth: { user: SMTP_USER, pass: SMTP_PASS } })
  : null

export async function sendEnquiry(data) {
  const text = Object.entries(data)
    .filter(([key, value]) => value && key !== 'honeypot')
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')

  if (!transport) {
    if (process.env.NODE_ENV === 'production') throw new Error('SMTP is not configured')
    console.log(`[dev] New enquiry\n${text}`)
    return
  }
  await transport.sendMail({
    from: SMTP_USER,
    to: MAIL_TO,
    replyTo: data.email,
    subject: `Website enquiry from ${data.name.replace(/[\r\n]/g, ' ')}`,
    text, // plain text only: nothing user-supplied is rendered as HTML
  })
}
