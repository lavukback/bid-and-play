# Bid & Play

Türkçe, açık temalı, responsive iki kişilik mini ihale oyunu. Bu sürümde ana sayfa ve oyun odası arayüzü daha kapsamlı bir görsel tasarımla yenilenmiştir; mevcut yerel oyun akışı korunmuştur.

## Gereksinimler
- Node.js 18 veya üzeri

## Kurulum
1. ZIP dosyasını bilgisayarına çıkar.
2. Terminali `bid-and-play` klasöründe aç.
3. `npm install` komutunu çalıştır.
4. `npm start` komutunu çalıştır.
5. Tarayıcıda `http://localhost:3000` adresini aç.

İsteğe bağlı AI ürün üretimi için `.env.example` dosyasını `.env` olarak kopyalayıp `OPENAI_API_KEY` alanını doldurabilirsin. API anahtarı olmadan da hazır içerik havuzuyla oynanabilir.

## Oyun özellikleri
- Aynı cihazda iki oyuncu
- Yemek, tatlı, teknoloji, seyahat ve sürpriz ihale kategorileri
- 10 ürünlük tur akışı
- İki oyuncu için $20 başlangıç bütçesi
- Her oyuncunun en fazla 5 ürün toplaması
- Sayısal fiyat girişi ve + / - kontrolleri
- Bütçeye göre satış sınırları
- Koleksiyonlar, ihale geçmişi ve oyunu sıfırlama
- Mobil uyumlu ana sayfa ve oyun odası
- API anahtarı varsa sunucu üzerinden isteğe bağlı AI ürün üretimi

## Henüz eklenmeyenler
- Gerçek jüri / koleksiyon puanlama sistemi
- Kullanıcı hesabı ve kalıcı veritabanı
- Oda koduyla online çok oyunculu oyun
- Topluluk hakemliği ve davet sistemi
- Yayına alma / hosting yapılandırması


## Yeni parti oyunları (ilk sürüm)

Platforma tek telefon üzerinden sunuculuk yapılan dokuz parti oyunu eklendi: Son Karar, Rüya Kadro (7 tema modu), Mahkeme, Kim Yalan Söylüyor?, Tarafını Seç, Grubun Kararı, Hikâyeyi Tamamla, Yaklaş Bakalım ve Karışık İsimler. Oyuncu adları oyun başlangıcında girilir; parti oyunları 2–10 kişilik grupları destekler (Mahkeme ve Kim Yalan Söylüyor? için en az 3 kişi önerilir). Parti oyunları tarayıcıda istemci tarafında çalışır; yeni API gerektirmez. Mevcut ihale oyununun kodu korunmuştur.
