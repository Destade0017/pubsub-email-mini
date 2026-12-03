import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 5004;

const startServer = async () => {
   

    app.listen(PORT, () => {
        console.log(`[Server] Running on http://localhost:${PORT}`)
    });
};

startServer();