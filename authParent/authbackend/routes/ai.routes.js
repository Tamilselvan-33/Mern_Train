const express = require("express");

const router = express.Router();



const { ask_ai } = require("../controllers/ai.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const ai_rate_limiter = require("../middlewares/rate_limit.middleware");
router.post("/ask", authMiddleware,ai_rate_limiter, ask_ai);

module.exports = router;