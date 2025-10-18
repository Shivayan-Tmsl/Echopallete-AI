import express from "express";
import * as dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const router = express.Router();

router.route("/").get((req, res) => {
  res.send("Hello from ClipDrop DALL-E route!");
});

router.route("/").post(async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log("🟢 Received prompt:", prompt);

    const response = await fetch(
      "https://clipdrop-api.co/text-to-image/v1",
      {
        method: "POST",
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY, // ClipDrop API key
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt,
          // Optional parameters you can tweak
          // width: 512,
          // height: 512,
          // steps: 30
        }),
      }
    );

    const contentType = response.headers.get("content-type");
    console.log("📦 ClipDrop response type:", contentType);

    if (contentType.includes("application/json")) {
      const errorData = await response.json();
      console.error("❌ ClipDrop Error:", errorData);
      return res
        .status(400)
        .json({ error: errorData.error || "Model error" });
    }

    // If successful, return image as base64
    const buffer = await response.arrayBuffer();
    const base64Image = Buffer.from(buffer).toString("base64");

    res.status(200).json({ photo: base64Image });
  } catch (error) {
    console.error("🔥 Error generating image:", error);
    res.status(500).json({ error: error.message || "Image generation failed" });
  }
});

export default router;
