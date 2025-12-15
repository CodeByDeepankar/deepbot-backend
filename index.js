import express from "express";
import cors from "cors";
import "dotenv/config";
import { getBotReply } from "./chatbot.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Chatbot backend is running" });
});

app.post("/api/v1/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    const reply = await getBotReply(userMessage);

    res.json({
      success: true,
      data: { reply },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: "AI service unavailable",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
