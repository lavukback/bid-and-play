import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Render health check endpoint
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

const fallback = {
  food: ["Kısır","Adana Kebap","Mantı","Suşi","Lahmacun","İskender","Pizza","Mercimek Çorbası","Künefe","Hamburger"],
  dessert: ["San Sebastian Cheesecake","Baklava","Tiramisu","Profiterol","Kazandibi","Magnolia","Künefe","Sufle","Dondurma","Trileçe"],
  tech: ["Kablosuz kulaklık","Mekanik klavye","Akıllı saat","Taşınabilir SSD","Oyun kolu","Monitör","Tablet","Powerbank","Mikrofon","Webcam"],
  travel: ["Deniz manzaralı otel gecesi","Uçak bileti","Butik kahvaltı","Spa paketi","Müze kartı","Tekne turu","Şehir içi ulaşım kartı","Gurme akşam yemeği","Doğa yürüyüşü turu","Konser bileti"]
};

app.post("/api/generate-auction", async (req, res) => {
  const { category = "food" } = req.body || {};
  const labels = {
    food: "Yemek İhalesi",
    dessert: "Tatlı İhalesi",
    tech: "Teknoloji İhalesi",
    travel: "Seyahat İhalesi",
    custom: "Sürpriz İhale"
  };
  if (!process.env.OPENAI_API_KEY) {
    const key = Object.hasOwn(fallback, category) ? category : "food";
    const items = [...fallback[key]].sort(() => Math.random() - 0.5).slice(0, 10);
    return res.json({ title: labels[category] || "Sürpriz İhale", items, source: "demo" });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = `Bid & Play adlı iki kişilik oyun için "${labels[category] || category}" kategorisinde 10 farklı, gerçekçi ve kısa ihale ürünü oluştur. Ürünler birbirinden farklı ve eğlenceli olsun. Yalnızca JSON döndür: {"items":["..."]}. Tam 10 ürün olsun.`;
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Sen bir parti oyunu içerik tasarımcısısın. Sadece istenen JSON nesnesini üret." },
        { role: "user", content: prompt }
      ],
      temperature: 1
    });
    const parsed = JSON.parse(response.choices[0].message.content || "{}");
    const items = Array.isArray(parsed.items) ? parsed.items.map(x => String(x).trim()).filter(Boolean).slice(0, 10) : [];
    if (items.length !== 10) throw new Error("AI 10 geçerli ürün döndürmedi.");
    res.json({ title: labels[category] || "Sürpriz İhale", items, source: "ai" });
  } catch (error) {
    console.error("AI içerik üretimi başarısız:", error.message);
    const key = Object.hasOwn(fallback, category) ? category : "food";
    res.status(200).json({ title: labels[category] || "Sürpriz İhale", items: [...fallback[key]].sort(() => Math.random() - 0.5), source: "fallback", warning: "AI üretimi kullanılamadı; hazır içerik havuzu kullanıldı." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`Bid & Play çalışıyor: http://localhost:${port}`));
