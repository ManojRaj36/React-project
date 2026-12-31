
const { Resend } = require("resend");

const resend = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

const requireResend = () => {
    if (!resend) {
        throw new Error("RESEND_API_KEY is not configured");
    }
};

const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const sendWelcomeEmail = async (recipientEmail, recipientName) => {
    requireResend();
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
    requireResend();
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

const sendContactConfirmationEmail = async ({ recipientEmail, recipientName, service, message, enquiryId, submittedAt }) => {
    requireResend();
    const testMode = process.env.RESEND_TEST_MODE === "true";
    const destination = testMode ? process.env.RESEND_TEST_EMAIL : recipientEmail;
    if (!destination) {
        throw new Error(testMode ? "RESEND_TEST_EMAIL is not configured" : "Customer email is not available");
    }

    const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "Handyman <onboarding@resend.dev>",
        to: [destination],
        subject: "We Received Your Enquiry – Handyman Service",
        text: `Hi ${recipientName},\n\nWe received your enquiry for ${service}.\n\nEnquiry details:\n${message}\n\nEnquiry ID: ${enquiryId}\nSubmitted: ${submittedAt}\n\nOur team will contact you soon.\n\nHandyman Service`,
        html: `<p>Hi ${escapeHtml(recipientName)},</p><p>We received your enquiry for <strong>${escapeHtml(service)}</strong>.</p><p><strong>Enquiry details:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><p>Enquiry ID: ${escapeHtml(enquiryId)}<br>Submitted: ${escapeHtml(submittedAt)}</p><p>Our team will contact you soon.</p><p>Handyman Service</p>`
    });

    if (error) throw new Error(error.message);
    return data;
};

const sendContactAdminEmail = async ({ enquiryId, firstName, lastName, email, phone, service, message, submittedAt }) => {
    requireResend();
    const testMode = process.env.RESEND_TEST_MODE === "true";
    const destination = testMode
        ? process.env.RESEND_TEST_EMAIL
        : process.env.ADMIN_EMAIL;
    if (!destination) {
        throw new Error(testMode ? "RESEND_TEST_EMAIL is not configured" : "ADMIN_EMAIL is not configured");
    }

    const fullName = `${firstName} ${lastName}`;
    const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "Handyman <onboarding@resend.dev>",
        to: [destination],
        subject: "New Contact Enquiry – Handyman Website",
        text: `New contact enquiry\n\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nMessage:\n${message}\n\nEnquiry ID: ${enquiryId}\nSubmission date: ${submittedAt}`,
        html: `<h2>New Contact Enquiry</h2><p><strong>Name:</strong> ${escapeHtml(fullName)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Phone:</strong> ${escapeHtml(phone)}<br><strong>Service:</strong> ${escapeHtml(service)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p><p><strong>Enquiry ID:</strong> ${escapeHtml(enquiryId)}<br><strong>Submission date:</strong> ${escapeHtml(submittedAt)}</p>`
    });

    if (error) throw new Error(error.message);
    return data;
};

module.exports = {
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendContactConfirmationEmail,
    sendContactAdminEmail
};
