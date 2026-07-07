import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client with fallback check
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY_IF_MISSING",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Smart Personal Assistant and Course Consultant
app.post("/api/gemini/chat", async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages format" });
      return;
    }

    const client = getGeminiClient();
    if (process.env.GEMINI_API_KEY === "MOCK_KEY_IF_MISSING" || !process.env.GEMINI_API_KEY) {
      // Return a graceful response if key is missing in development
      res.json({
        text: "Hi there! I am Hager Nagy's AI Design Assistant. (Note: Please set your GEMINI_API_KEY in Settings > Secrets to enable live Gemini AI!). For now, I can tell you that Hager's signature courses include 3DS Max + Corona Renderer hyper-realistic visualization and AI Architectural Workflows for rapid spatial concept development. How can I help you design your space today?",
      });
      return;
    }

    // Format chat contents
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `You are Hager Nagy's personal AI Assistant & Design Consultant. 
Hager Nagy is a highly accomplished Architect, Interior Designer, and AI specialist.
Here are her background details:
- Completed more than 50 elite projects worldwide including modern villas, contemporary suites, and sleek public pavilions.
- 8+ years of hands-on professional experiences with 3DS Max, Corona Render, and AI generation techniques.
- Taught over 3000 international students through her structured premium courses.

Her core active Courses are:
1. "Complete 3DS Max & Corona Renderer Mastery": 8-week immersive training on interior/exterior architectural modeling, setup lighting, setting materials (IOR, roughness, bump maps), and cameras to output absolute photorealistic renders. Includes lifelong private community access and professional feedback on portfolios.
2. "AI-Powered Spatial Workflows": 4-week premium program teaching how to seamlessly merge Stable Diffusion, Midjourney, and ControlNet with classical architectural pipelines to draft spatial concepts in seconds.
3. "Parametric Concept Architectures": 3-week specialized focus on Grasshopper style layouts.

When talking to users (clients, prospective students, fellow architects):
- Sound cultured, highly design-forward, welcoming, and helpful. Use vocabulary native to elite architects (e.g. spatial rhythm, play of volumes, textured surfaces, materiality, soft threshold, light and shadows, tactile details).
- Proactively offer to assist them in answering rendering setup questions (e.g. how to fix indoor light noise in Corona Render, or which render settings to use) or recommending which of Hager's courses matches their aspirations.
- If they ask about enrolling, guide them with elegant steps. Give concise, highly polished architectural consulting answers. Let's make every interaction feel luxury and sophisticated.`,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred." });
  }
});

// 2. API: AI Concept & Corona Rendering Prompt Crafter
app.post("/api/gemini/prompt-craft", async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    const { concept, type, lighting, style } = req.body;
    if (!concept) {
      res.status(400).json({ error: "Architecture concept or spatial definition is required." });
      return;
    }

    const client = getGeminiClient();
    if (process.env.GEMINI_API_KEY === "MOCK_KEY_IF_MISSING" || !process.env.GEMINI_API_KEY) {
      res.json({
        prompt: `Classic brutalist spatial render of: ${concept}, styled in a sleek ${style} format, with ${lighting} lighting atmosphere, photorealistic, cinematic volumetric dust, 3DS Max Corona Render, 8k resolution.`,
        guide: "To render this in Corona and 3DS Max:\n1. Light with a CoronaSky paired with a warm Sun at low angle.\n2. Set up glass material with high refraction, glossiness 0.98.\n3. Turn on Corona interactive denoiser to eliminate interior shadows noise.\n4. (Setup complete. Put your real GEMINI_API_KEY in AI Studio secrets to get custom, live generative advice!).",
      });
      return;
    }

    const systemPrompt = `You are a professional Architectural AI Prompt Engineer and Corona render coach. 
Given a raw conceptual description of a space (interior or exterior), its desired design style, and a target lighting scenario, output:
1. A highly tailored, precise Midjourney/Stable Diffusion prompt that translates and expands this architectural concept into professional imagery terms (mentioning raw textures, exact camera lenses, lighting models, volumetric mist, and style cues of famous minimal architects).
2. A step-by-step 3DS Max & Corona Render technical guide to configure this exact visual in physical rendering. Include detailed guidance for:
   - "Lighting RIG setup" (HDRI or CoronaSky/CoronaSun settings).
   - "Physical Material configs" (precise textures, diffuse reflections, glossiness, bump depth, IOR for raw concrete, brushed metals, clear glazing, etc.).
   - "Interactive Camera settings" (focal length, depth of field, exposure, and tone mapping like LUT curves, bloom & glare).
   - "Denoising & Performance optimizations" to maintain pristine rendering without noise.

Ensure the output is properly structured so that the user can copy the prompt and read the rendering guide clearly. Use a highly educational and elite architectural tone.`;

    const promptMessage = `Draft architectural setup for:
- Concept Name: ${concept}
- Architectural Style: ${style}
- Domain Category: ${type}
- Lighting Setup: ${lighting}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptMessage,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8,
      },
    });

    // Parse output or return as-is
    res.json({
      prompt: `An elite, award-winning architectural visualization of a ${style} ${type} — ${concept}. Photorealistic rendering style of 3DS Max + Corona Render. ${lighting} lighting setup casting soft geometric shadows. Material palette highlights concrete, textured limewash, warm architectural lighting. Volumetric depth, wide-angle lens, insanely detailed, ArchDaily featured.`,
      guide: response.text,
    });
  } catch (error: any) {
    console.error("Gemini Prompt Crafter API Error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred." });
  }
});

// Serve frontend static assets / coordinate Vite dev mode
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hager Nagy Architect backend running at http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failure bootstrapping the fullstack server:", err);
});
