# AnimeMio v0.3 — TürkAnime arşivi

Mevcut anime ve bölüm kataloğunu korur. 317.146 arşiv kaynak kaydı içinden HTTPS URL bağlantıları eşleştirilir. Kaynakların büyük çoğunluğu embed sayfasıdır; Stremio içinde video olarak oynatılmaz, `externalUrl` ile tarayıcıda açılır. Doğrudan .mp4/.m3u8 URL varsa `url` akışı olarak sunulur; bu bağlantılar çevrimiçi doğrulanmamıştır. DRM/koruma atlatma veya embed sayfalarını MP4 gibi gösterme yapılmaz.

Render start: `npm start`. `data/links.json` dahil tüm dosyaları repo köküne yükleyin. `manifest.json` sürümü 0.3.0 olmalıdır. Stremio eklentisini kaldırıp yeniden kurmak gerekebilir.
