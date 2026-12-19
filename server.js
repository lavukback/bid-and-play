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
  food: ["Kısır", "Adana Kebap", "Mantı", "Suşi", "Lahmacun", "İskender", "Pizza", "Mercimek Çorbası", "Künefe", "Hamburger"],
  dessert: ["San Sebastian Cheesecake", "Baklava", "Tiramisu", "Profiterol", "Kazandibi", "Magnolia", "Künefe", "Sufle", "Dondurma", "Trileçe"],
  tech: ["Kablosuz kulaklık", "Mekanik klavye", "Akıllı saat", "Taşınabilir SSD", "Oyun kolu", "Monitör", "Tablet", "Powerbank", "Mikrofon", "Webcam"],
  travel: ["Deniz manzaralı otel gecesi", "Uçak bileti", "Butik kahvaltı", "Spa paketi", "Müze kartı", "Tekne turu", "Şehir içi ulaşım kartı", "Gurme akşam yemeği", "Doğa yürüyüşü turu", "Konser bileti"],
  pizza: ["Mozzarella", "Taze fesleğen", "San Marzano domates", "Parmesan", "Mantar", "Siyah zeytin", "Sucuk", "Ananas", "Konserve mısır", "Aşırı acı sos"],
  burger: ["Dana smash köfte", "Cheddar", "Karamelize soğan", "Turşu", "Gevrek marul", "Özel burger sosu", "Çıtır bacon", "Olgun domates", "Fazla pişmiş köfte", "Bayat peynir"],
  cuisine: ["Japon suşisi", "İtalyan risottosu", "Meksika tacosu", "Tayland pad thai", "Hint butter chicken", "İspanyol paellası", "Gürcü haçapurisi", "Kore bibimbap", "İngiliz jöleli yemeği", "İskandinav surströmming"],
  istanbul: ["Moda", "Bebek", "Nişantaşı", "Caddebostan", "Etiler", "Balat", "Kadıköy", "Bağcılar", "Esenyurt", "Sultangazi"],
  series: ["Ezel", "Avrupa Yakası", "Kurtlar Vadisi", "Aşk-ı Memnu", "Behzat Ç.", "Leyla ile Mecnun", "Şahsiyet", "Yargı", "İşler Güçler", "İkinci Bahar"],
  characters: ["Ezel Bayraktar", "Polat Alemdar", "Süleyman Çakır", "Behzat Ç.", "Bihter Ziyagil", "Burhan Altıntop", "Mecnun Çınar", "Yılmaz karakteri (İşler Güçler)", "Harun (Behzat Ç.)", "Aslı (Avrupa Yakası)"],
  destinations: ["İtalya", "Yunanistan", "Japonya", "Maldivler", "İsviçre", "İspanya", "Tayland", "Hindistan", "İzlanda", "Fas"]
};

app.post("/api/generate-auction", async (req, res) => {
  const { category = "food" } = req.body || {};
  const labels = {
  "food": "Yemek İhalesi",
  "dessert": "Tatlı İhalesi",
  "tech": "Teknoloji İhalesi",
  "travel": "Seyahat İhalesi",
  "pizza": "En İyi Pizza",
  "burger": "En İyi Hamburger",
  "cuisine": "Dünya Mutfakları",
  "istanbul": "İstanbul'da Yaşam",
  "series": "Türk Dizileri",
  "characters": "Türk Dizi Karakterleri",
  "destinations": "Tatil Rotaları",
  "custom": "Sürpriz İhale"
};
  if (!process.env.OPENAI_API_KEY) {
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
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
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
    res.status(200).json({ title: labels[category] || "Sürpriz İhale", items: [...fallback[key]].sort(() => Math.random() - 0.5), source: "fallback", warning: "AI üretimi kullanılamadı; hazır içerik havuzu kullanıldı." });
  }
});


const categoryNames = {
  food:"Yemek", dessert:"Tatlı", tech:"Teknoloji", travel:"Seyahat",
  pizza:"En İyi Pizza", burger:"En İyi Hamburger", cuisine:"Dünya Mutfakları",
  istanbul:"İstanbul'da Yaşam", series:"Türk Dizileri",
  characters:"Türk Dizi Karakterleri", destinations:"Tatil Rotaları"
};

app.post("/api/evaluate-game", async (req, res) => {
  const { category, collections } = req.body || {};
  const valid = (list) => Array.isArray(list) && list.length === 5 && list.every(x => typeof x === "string" && x.length <= 160);
  if (!categoryNames[category] || !collections || !valid(collections.A) || !valid(collections.B)) {
    return res.status(400).json({ error: "Değerlendirme için iki oyuncunun da 5 ürünü gerekli." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "Yapay zekâ jüri servisi için Render ortamında OPENAI_API_KEY tanımlanmalı." });
  }
  const criteria = {
    pizza: "Pizza malzemelerinin lezzet uyumu, denge, çeşitlilik ve birlikte iyi bir pizza oluşturma potansiyeli.",
    burger: "Köfte, peynir, ekmekle uyumlu malzemeler, sos dengesi, doku ve bütünlüklü hamburger oluşturma potansiyeli.",
    series: "Dizilerin anlatı kalitesi, senaryo, oyunculuk, özgünlük, kültürel etki ve genel izleyici değeri. Bir araya gelme/kompozisyon arama.",
    characters: "Karakterlerin derinliği, yazımı, oyunculuk performansı, unutulmazlığı ve hikâyeye etkisi. Bir araya gelme/kompozisyon arama.",
    istanbul: "Semtleri yaşanabilirlik, ulaşım, yeşil alan, sosyal imkânlar ve günlük hayatın pratikliği açısından; genelleme ve damgalamadan değerlendir.",
    destinations: "Seyahat deneyimi, kültürel/doğal çeşitlilik, ulaşım ve ziyaretçi açısından genel çekicilik.",
    cuisine: "Yemeklerin lezzet, özgünlük, mutfak kültürü ve çeşitlilik açısından genel değeri.",
    food: "Yemeklerin lezzeti, niteliği, özgünlüğü ve genel çekiciliği.",
    dessert: "Tatlıların lezzeti, teknik niteliği, dengesi ve genel çekiciliği.",
    tech: "Ürünlerin kullanışlılığı, performansı, dayanıklılığı ve genel faydası.",
    travel: "Seyahat seçeneklerinin deneyim değeri, çeşitliliği ve kullanışlılığı."
  };
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = `BID & PLAY oyununda ${categoryNames[category]} kategorisi bitti. Oyuncu A'nın koleksiyonu: ${JSON.stringify(collections.A)}. Oyuncu B'nin koleksiyonu: ${JSON.stringify(collections.B)}.\n\nKazananı yalnızca koleksiyonların niteliğine göre belirle. İhale fiyatlarını, harcanan veya kalan parayı, teklif miktarlarını ve satın alma sırasını ASLA değerlendirme; bu bilgiler kararın parçası değildir. Her iki tarafı aynı ölçütlerle değerlendir. Kategori ölçütleri: ${criteria[category]}.\n\nKısa, eğlenceli ama gerekçeli bir jüri kararı ver. Açık fark yoksa tie seç. Yalnızca şu JSON biçiminde yanıtla: {"winner":"A"|"B"|"tie","reason":"Türkçe 2-4 cümlelik karar gerekçesi","strengthsA":"Oyuncu A'nın güçlü yanı, 1-2 cümle","strengthsB":"Oyuncu B'nin güçlü yanı, 1-2 cümle"}`;
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Sen tarafsız, tutarlı ve eğlenceli bir oyun jürisisin. Bütçe ve fiyat bilgilerini asla kullanma. Sadece verilen koleksiyonları değerlendir ve yalnızca geçerli JSON döndür." },
        { role: "user", content: prompt }
      ],
      temperature: 0.6
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    if (!["A","B","tie"].includes(result.winner) || !result.reason) throw new Error("Jüri yanıtı geçersiz.");
    res.json({ winner: result.winner, reason: String(result.reason).slice(0,1200), strengthsA: String(result.strengthsA || "").slice(0,500), strengthsB: String(result.strengthsB || "").slice(0,500) });
  } catch (error) {
    console.error("AI jüri değerlendirmesi başarısız:", error.message);
    res.status(500).json({ error: "Yapay zekâ değerlendirmesi sırasında hata oluştu. Biraz sonra tekrar deneyin." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`Bid & Play çalışıyor: http://localhost:${port}`));
