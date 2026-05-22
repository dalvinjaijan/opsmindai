import express from "express";

import {
  askQuestion,
  getChatHistory
} from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/ask",protect,authorize('user'), askQuestion);
router.get("/chatHistory",protect,authorize('user'), getChatHistory);


export default router;