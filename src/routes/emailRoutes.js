import express from "express";
import { rateLimiter } from "../middlewares/rateLimiter.js";
import { sendEmailHandler } from "../controllers/emailController.js";

const router = express.Router();

router.post("/send-email", rateLimiter, sendEmailHandler);

export default router;
