
const nodemailer = require("nodemailer");

const smtpPort = Number(process.env.SMTP_PORT);

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD
    }
});

const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const checkSMTPConfig = () => {
    const missing = [
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_EMAIL",
        "SMTP_PASSWORD"
    ].filter(name => !process.env[name]);

    if (missing.length > 0) {
        throw new Error(`SMTP configuration missing: ${missing.join(", ")}`);
    }
};

const sendWelcomeEmail = async (recipientEmail, recipientName) => {
    checkSMTPConfig();

    const safeRecipientName = escapeHtml(recipientName);

    await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to: recipientEmail,
        subject: "Welcome to Handyman",
        text: `Hi ${recipientName}, welcome to Handyman!`,
        html: `<p>Hi ${safeRecipientName},</p><p>Welcome to Handyman!</p>`
    });
};

const sendPasswordResetEmail = async (recipientEmail, resetToken) => {
    checkSMTPConfig();

    if (!process.env.FRONTEND_URL) {
        throw new Error("FRONTEND_URL is not configured");
    }

    const resetLink = `${process.env.FRONTEND_URL.replace(/\/$/, "")}/reset-password/${encodeURIComponent(resetToken)}`;

    await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to: recipientEmail,
        subject: "Reset your Handyman password",
        text: `Reset your Handyman password using this link: ${resetLink}\nThis link expires in 15 minutes.`,
        html: `<p>Use the link below to reset your Handyman password:</p><p><a href="${resetLink}">Reset Password</a></p><p>This link expires in 15 minutes.</p>`
    });
};

const verifySMTPConnection = async () => {
    checkSMTPConfig();

    if (!Number.isInteger(smtpPort) || smtpPort <= 0) {
        throw new Error("SMTP_PORT must be a valid port number");
    }

    return transporter.verify();
};

module.exports = {
    sendWelcomeEmail,
    sendPasswordResetEmail,
    verifySMTPConnection
};