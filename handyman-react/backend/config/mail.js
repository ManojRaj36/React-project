
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const sendWelcomeEmail = async (recipientEmail, recipientName) => {
    const safeRecipientName = escapeHtml(recipientName);

    const { data, error } = await resend.emails.send({
        from: "Handyman <onboarding@resend.dev>",
        to: [process.env.RESEND_TEST_EMAIL],
        subject: "Welcome to Handyman",
        text: `Hi ${recipientName}, welcome to Handyman!`,
        html: `<p>Hi ${safeRecipientName},</p><p>Welcome to Handyman!</p>`
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

const sendPasswordResetEmail = async (recipientEmail, resetToken) => {
    if (!process.env.FRONTEND_URL) {
        throw new Error("FRONTEND_URL is not configured");
    }

    const resetLink = `${process.env.FRONTEND_URL.replace(/\/$/, "")}/reset-password/${encodeURIComponent(resetToken)}`;

    const { data, error } = await resend.emails.send({
        from: "Handyman <onboarding@resend.dev>",
        to: [process.env.RESEND_TEST_EMAIL],
        subject: "Reset your Handyman password",
        text: `Reset your Handyman password using this link: ${resetLink}\nThis link expires in 15 minutes.`,
        html: `<p>Use the link below to reset your Handyman password:</p><p><a href="${resetLink}">Reset Password</a></p><p>This link expires in 15 minutes.</p>`
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

module.exports = {
    sendWelcomeEmail,
    sendPasswordResetEmail
};
