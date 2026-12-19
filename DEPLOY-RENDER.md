# BID & PLAY — Render ücretsiz yayınlama

Bu proje Render üzerinde ücretsiz Node.js Web Service olarak çalışacak şekilde hazırlanmıştır.

## Render ayarları
- New > Blueprint ile GitHub deposunu bağlayıp `render.yaml` dosyasını kullanın; veya New > Web Service seçin.
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: Free
- Health Check Path: `/health`

## Notlar
- `OPENAI_API_KEY` zorunlu değildir. Anahtar tanımlanmadığında oyun hazır içerik havuzuyla çalışır.
- API anahtarını kaynak koda veya GitHub deposuna eklemeyin. Kullanılacaksa Render Dashboard > Environment bölümünde `OPENAI_API_KEY` olarak tanımlayın.
- Render ücretsiz web servisleri 15 dakika boşta kalınca uykuya geçebilir ve ilk istekte yeniden açılmaları yaklaşık bir dakika sürebilir.
- Ücretsiz servisin dosya sistemi kalıcı değildir. Bu sürüm oyun verilerini sunucuda kalıcı saklamaz.
