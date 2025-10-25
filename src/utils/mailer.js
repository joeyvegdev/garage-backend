import nodemailer from 'nodemailer'
export const transporter = process.env.SMTP_HOST ? nodemailer.createTransport({
  host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT||587), secure:false,
  auth:{ user:process.env.SMTP_USER, pass:process.env.SMTP_PASS }
}) : null
export async function sendMail(to, subject, text){ if(!transporter) return; await transporter.sendMail({ from: process.env.SMTP_FROM||'no-reply@kjk.local', to, subject, text }) }
