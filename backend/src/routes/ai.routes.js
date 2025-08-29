import express from "express";
import { getAIResponse } from "../controller/ai.controller.js";

const router = express.Router();

router.post("/get-review", getAIResponse);

export default router;