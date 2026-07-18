import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import "dotenv/config";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.post("/api/gemini/generate", async (req, res) => {
  const { model, prompt, system, imageBase64, format, options } = req.body;

  try {
    const contents: any = [];
    const parts: any = [];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg", // Fallback or parsed from base64
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        }
      });
    }
    
    if (prompt) {
      parts.push({ text: prompt });
    }
    
    contents.push({ parts });

    const config: any = {
      systemInstruction: system,
    };

    if (options) {
      if (options.temperature !== undefined) config.temperature = options.temperature;
      if (options.top_p !== undefined) config.topP = options.top_p;
      if (options.top_k !== undefined) config.topK = options.top_k;
      if (options.num_predict !== undefined) config.maxOutputTokens = options.num_predict;
    }

    if (format === 'json') {
      config.responseMimeType = "application/json";
    }

    const response = await ai.models.generateContent({
      model: model || "gemini-3.5-flash",
      contents,
      config
    });

    res.json({ response: response.text });
  } catch (error: any) {
    console.error("Gemini Proxy error:", error);
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
