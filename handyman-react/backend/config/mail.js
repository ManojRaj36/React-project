const nodemailer = require("nodemailer")
const path = require("path")
const fs = require("fs")
const envPath = path.join(__dirname, "..", ".env")
require("dotenv").config({ path: envPath })

const smtpPort = Number(process.env.SMTP_PORT)

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD
    }
})

const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")

const sendWelcomeEmail = async (recipientEmail, recipientName) => {
    if(!process.env.SMTP_HOST || !smtpPort || !process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
        throw new Error("SMTP configuration is incomplete")
    }

    const safeRecipientName = escapeHtml(recipientName)

    await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to: recipientEmail,
        subject: "Welcome to Handyman",
        text: `Hi ${recipientName}, welcome to Handyman!`,
        html: `<p>Hi ${safeRecipientName},</p><p>Welcome to Handyman!</p>`
    })
}

const sendPasswordResetEmail = async (recipientEmail, resetToken) => {
    if(!process.env.SMTP_HOST || !smtpPort || !process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
        throw new Error("SMTP configuration is incomplete")
    }

    if(!process.env.FRONTEND_URL) {
        throw new Error("FRONTEND_URL is not configured")
    }

    const resetLink = `${process.env.FRONTEND_URL.replace(/\/$/, "")}/reset-password/${encodeURIComponent(resetToken)}`

    await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to: recipientEmail,
        subject: "Reset your Handyman password",
        text: `Reset your Handyman password using this link: ${resetLink}\nThis link expires in 15 minutes.`,
        html: `<p>Use the link below to reset your Handyman password:</p><p><a href="${resetLink}">Reset Password</a></p><p>This link expires in 15 minutes.</p>`
    })
}

const verifySMTPConnection = async () => {
    if(!fs.existsSync(envPath)) {
        throw new Error(`SMTP .env file was not found at ${envPath}`)
    }

    const missingVariables = [
        ["SMTP_HOST", process.env.SMTP_HOST],
        ["SMTP_PORT", process.env.SMTP_PORT],
        ["SMTP_EMAIL", process.env.SMTP_EMAIL],
        ["SMTP_PASSWORD", process.env.SMTP_PASSWORD]
    ].filter(([, value]) => !value).map(([name]) => name)

    if(missingVariables.length > 0) {
        throw new Error(`SMTP configuration is missing: ${missingVariables.join(", ")}`)
    }

    if(!Number.isInteger(smtpPort) || smtpPort <= 0) {
        throw new Error("SMTP_PORT must be a valid port number")
    }

    return transporter.verify()
}

module.exports = { sendWelcomeEmail, sendPasswordResetEmail, verifySMTPConnection }
