import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import { readFileSync } from "node:fs";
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

const auctionPools = JSON.parse(readFileSync(path.join(__dirname, "public", "auction-pools.json"), "utf8"));
const fallback = Object.fromEntries(Object.entries(auctionPools).map(([key, pools]) => [key, [...pools.popular, ...pools.medium]]));
function pickRandom(values, count) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy.slice(0, count);
}
function chooseAuctionItems(category, tier = "mixed", recentItems = []) {
  const pools = auctionPools[category] || auctionPools.food;
  const recent = new Set((Array.isArray(recentItems) ? recentItems : []).map(String));
  const available = values => {
    const unseen = values.filter(item => !recent.has(item));
    return unseen.length >= Math.min(5, values.length) ? unseen : values;
  };
  const normalizedTier = tier === "discovery" ? "medium" : tier;
  if (normalizedTier === "popular") return pickRandom(available(pools.popular), 10);
  if (normalizedTier === "medium") return pickRandom(available(pools.medium), 10);
  return [...pickRandom(available(pools.popular), 5), ...pickRandom(available(pools.medium), 5)];
}

app.post("/api/generate-auction", async (req, res) => {
  const { category = "food", tier = "mixed", recentItems = [] } = req.body || {};
  const labels = {
  "food": "Yemek İhalesi",
  "dessert": "Tatlı İhalesi",
  "pizza": "En İyi Pizza",
  "burger": "En İyi Hamburger",
  "cuisine": "Dünya Mutfakları",
  "istanbul": "İstanbul'da Yaşam",
  "series": "Türk Dizileri",
  "characters": "Türk Dizi Karakterleri",
  "destinations": "Tatil Rotaları",
  "animechars": "Anime Karakterleri",
  "wwe": "WWE / SmackDown Güreşçileri",
  "anime": "En İyi Animeler",
  "villains": "En İyi Villain Karakterleri",
  "marvel": "Marvel Savaşı",
  "dc": "DC Savaşı",
  "seriesbattle": "Dizi & Film Karakterleri Savaşı",
  "mythology": "Mitoloji Savaşı",
  "footballlegends": "Futbol Efsaneleri İhalesi",
  "turkishartists": "En İyi Türk Sanatçılar",
  "turkishrap": "En İyi Türkçe Rapçiler",
  "worldrap": "Dünya Rapçileri",
  "basketball": "Basketbol Efsaneleri",
  "creators": "YouTuber ve Yayıncılar",
  "hollywood": "Hollywood Yıldızları",
  "custom": "Sürpriz İhale"
};
  if (category !== "custom" && !Object.hasOwn(auctionPools, category)) {
    return res.status(400).json({ error: "Bu ihale kategorisi artık kullanılamıyor." });
  }
  if (Object.hasOwn(auctionPools, category)) {
    return res.json({ title: labels[category] || "İhale", items: chooseAuctionItems(category, tier, recentItems), source: "curated" });
  }

  if (!process.env.OPENAI_API_KEY) {
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
    const items = chooseAuctionItems(key, tier, recentItems);
    return res.json({ title: labels[category] || "Sürpriz İhale", items, source: "demo" });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = `Bid & Play adlı iki kişilik oyun için "${labels[category] || category}" kategorisinde 10 farklı, gerçekçi ve kısa ihale ürünü oluştur. Havuz modu: ${tier}. Efsaneler modunda yaygın olarak tanınan ikonik seçenekleri, orta modda orta bilinirlikte seçenekleri, karışık modda iki gruptan dengeli seçenekleri kullan. Şu seçenekleri tekrar etme: ${JSON.stringify(recentItems.slice(0,30))}. Ürünler birbirinden farklı ve eğlenceli olsun. Yalnızca JSON döndür: {"items":["..."]}. Tam 10 ürün olsun.`;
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
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
    res.status(200).json({ title: labels[category] || "Sürpriz İhale", items: chooseAuctionItems(key, tier, recentItems), source: "fallback", warning: "AI üretimi kullanılamadı; hazır içerik havuzu kullanıldı." });
  }
});



app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`Bid & Play çalışıyor: http://localhost:${port}`));
