import express from "express";
import { sendMessage, getUserMessages } from "../controllers/messageController.js";

const router = express.Router();

// POST /api/messages/send
router.post("/send", sendMessage);

// GET /api/messages/:userId
router.get("/:userId", getUserMessages);

export default router;
