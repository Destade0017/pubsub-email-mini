import express from "express";
import { sendEmail } from "./services/sendEmail.js";

const app = express();

//middlewares
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running!")
})

//basic app helath cheeck
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "APP is healthy!!",
        timestamp: new Date()
    })
})

app.post("/internal/events/process", async (req, res) => {
    //1. Check the Pub/Sub envelope
    const { message } = req.body || {};

        if(!message || !message.data || typeof message.data !== "string"){
            return res.status(400).json({
                success: false,
                message: "Invalid Pub/Sub payload: message.data is required"
            });
        }

    //2. Decode Base64 and parse JSON
    let payload; 

    try {

        const decodedString = Buffer.from(message.data, "base64").toString("utf-8");

        payload = JSON.parse(decodedString);

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid message.data: must be Base64-encoded JSON",
            error: error.message,
        })
    }

    //3. Validate email fields

    const { to, subject, text, html } = payload || {};

    if(!to || !subject || (!text && !html)){
        return res.status(400).json({
            success: false,
            message: "Missing required email fields"
        });
    }

    //4. send email => 200(success), 503(nack/retry)
    try {
        const result = await sendEmail({ to, subject, text, html});

        console.log(`[PubSub] Email sent | messageId = ${message.messageId || "n/a"} | emailId = ${result.id}`);

        return res.status(200).json({
            success: true,
            message: "Event processed and email sent",
            emailId: result.id,
        })
    } catch (error) {
        console.error(`[PubSub] Failed to process messageId=${message.messageId || "n/a"}:`, error.message);
        return res.status(503).json({
            success: false,
            message: "Temporary failure sending email; please retry",
        });
    }
});

export default app;
