import Groq from "groq-sdk";
import dotenv from 'dotenv';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import express from "express";

const app = express();
app.use(express.urlencoded({ extended: true }));

// serve public folder
app.use(express.static("public"));

// serve audio folder
app.use("/audio", express.static("audio"));

dotenv.config();

const client = new Groq({ apiKey: process.env.openAI_Key });

// Ensure audio folder exists
if (!existsSync("audio")) {
  mkdirSync("audio");
}

app.get("/", (req, resp) => {
  resp.sendFile(process.cwd() + "/public/index.html");
});

app.post("/audio", async (req, resp) => {
  try {
    const response = await client.audio.speech.create({
      model: "playai-tts",
      input: req.body.inputData,
      voice: req.body.voice || "alloy",  // default voice
    });

    const audioBuffer = Buffer.from(await response.arrayBuffer());
    const filePath = `audio/output_${Date.now()}.mp3`;

    writeFileSync(filePath, audioBuffer);

    resp.json({
      success: true,
      file: "/" + filePath
    });

  } catch (err) {
    console.error(err);
    resp.status(500).send("Error: " + err.message);
  }
});

app.listen(3200, () => console.log("Server running on 3200"));
