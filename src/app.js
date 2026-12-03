import express from "express";

const app = express();

//middlewares
app.use(express.json());

//basic app helath cheeck
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "APP is healthy!!",
        timestamp: new Date()
    })
})

export default app;
