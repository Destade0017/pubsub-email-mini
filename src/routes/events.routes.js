import { Router } from "express";
import { processEvent } from "../controllers/events.controller.js";
import { verifyPubSubOidc } from "../middlewares/verifyPubSubOidc.js";

const router = Router();

router.post("/process", verifyPubSubOidc, processEvent);

export default router;