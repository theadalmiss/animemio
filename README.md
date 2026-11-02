# AnimeMio v0.4 — native stream altyapısı

TürkAnimeTV arşivinin anime ve bölüm katalogları korunur. Stremio içinde video açmak için gerçek, erişimine izin verilen MP4/HLS medya URL’si gerekir. Arşivdeki `my.mail.ru/video/embed/...` gibi web oynatıcı URL’leri tek başına medya akışı değildir.

## Doğrulanmış akış ekleme

`data/verified-streams.json` dosyasına şu yapıda kayıt girin (yalnızca izinli kaynaklar):

```json
{
  "1|0-saiji-start-dash-monogatari-1-bolum": [
    {"name": "Lisanslı 1080p HLS", "url": "https://example.org/authorized/episode.m3u8"}
  ]
}
```

Buradaki URL **örnektir**, çalışır bir video değildir. Anahtar, `data/links.json` dosyasındaki anime ID + `|` + bölüm slug biçimindedir.

`SHOW_EXTERNAL_LINKS=false` Render ortam değişkeniyle harici oynatıcı seçenekleri gizlenebilir. Varsayılan olarak eski bağlantılar korunur.

## Sınırlar

Mail.ru, Sibnet, VK vb. sağlayıcıların gömülü oynatıcıları bu sürümde otomatik çözülmez. DRM, oturum koruması, erişim engeli ve telif kısıtlamaları aşılmaz. Doğrudan URL'lerin süresi dolabilir ve bazı Stremio istemcilerinde HLS destek farklılıkları olabilir.

Render: `npm install` ve `npm start`. Manifest: `/manifest.json`.
