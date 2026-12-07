import { Router } from "express";
import { processEvent } from "../controllers/events.controller.js";

const router = Router();

router.post("/process", processEvent);

export default router;