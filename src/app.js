import express from "express";
import eventsRouter from "./routes/events.routes.js";

const app = express();

//middlewares
app.use(express.json());

//basic app routes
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

app.use("/internal/events", eventsRouter);

export default app;
