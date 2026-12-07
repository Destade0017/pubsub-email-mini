import { Resend } from "resend";

export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const resendApiKey = process.env.RESEND_API_KEY

        if (!resendApiKey) {
            throw new Error("RESEND_API_KEY is missing in env");
        }

        if (!to || !subject || (!text && !html)) {
            throw new Error("Missing required fields: All fields are required!")
        }

        const resend = new Resend(resendApiKey)

        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM || "onboarding@resend.dev",
            to,
            subject,
            text,
            html,
        });

        if (error) {
            throw new Error(error.message);
        }

        return data;
    } catch (error) {
        console.error("[Resend] error:", error.message);
        throw error;
    }
}