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
- 24 ihale kategorisi
- Kategoriye göre Efsaneler, Orta Seviye ve Karışık Efsaneler içerik havuzu
- 10 ürünlük tur akışı
- İki oyuncu için $20 başlangıç bütçesi
- Her oyuncunun en fazla 5 ürün toplaması
- Sayısal fiyat girişi ve + / - kontrolleri
- Bütçeye göre satış sınırları
- Koleksiyonlar, ihale geçmişi ve oyunu sıfırlama
- Mobil uyumlu ana sayfa ve oyun odası
- Hazır ihale havuzları Android uygulamasında internet bağlantısı olmadan da kullanılabilir
- API anahtarı varsa sunucu üzerinden isteğe bağlı AI ürün üretimi

## Henüz eklenmeyenler
- Gerçek jüri / koleksiyon puanlama sistemi
- Kullanıcı hesabı ve kalıcı veritabanı
- Oda koduyla online çok oyunculu oyun
- Topluluk hakemliği ve davet sistemi
- Yayına alma / hosting yapılandırması


## Yeni parti oyunları (ilk sürüm)

Platformda tek telefon üzerinden sunulan 18 parti oyunu bulunur. Oyuncu adları oyun başlangıcında girilir, tur sayısı seçilir ve her turda puan tablosu kullanılabilir. Mahkeme, Kim Yalan Söylüyor?, Grubun Kararı, Casus Kim? ve Sahte Ressam en az üç kişiyle oynanır. Parti oyunları tarayıcıda istemci tarafında çalışır; yeni API gerektirmez.

İhale havuzları `public/auction-pools.json` içinde kategori başına ayrı Efsaneler ve Orta Seviye listeleriyle tanımlanır. Karışık havuz her iki listeden de seçenek alır. Site API'si ve Android'in yerel yedeği aynı veri dosyasını kullanır. Seçenek fotoğrafları Wikipedia sayfa görsellerinden aranır; eşleşme yoksa kategoriye ait fotoğraf gösterilir.
