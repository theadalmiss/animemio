# AniArşiv Stremio — başlangıç sürümü

Bu depo, Stremio Addon SDK ile hazırlanmış bir katalog prototipidir.

## Şu an çalışanlar
- Stremio manifest endpoint'i
- AniArşiv katalog kaydı
- Anime metadata / bölüm listesi
- Arama filtresi
- Her bölüm için doğrudan oynatma URL'si tanımlanabilen stream handler

## Henüz tamamlanmayanlar
AniArşiv sitesi bu geliştirme oturumundan 403 Forbidden döndürdüğü için sitenin gerçek katalog/API/oynatıcı yapısı doğrulanamadı. Bu nedenle örnek veri yalnızca Ashita no Joe için bir başlangıç kaydıdır; sitenin tüm anime kataloğu henüz içe aktarılmış değildir.

`sourcePage` bir web sayfasıdır, video akışı değildir. Stremio'nun doğrudan oynatabilmesi için bölümün yetkili ve Stremio ile uyumlu doğrudan medya URL'si gerekir. Bu sürüm, böyle bir URL tanımlanmamışsa sahte oynatma bağlantısı üretmez.

## Yerelde çalıştırma
Node.js 18+ gerekir.

```bash
npm install
npm start
```

Manifest:
`http://localhost:7000/manifest.json`

## Veri ekleme
`data/anime.json` dosyasına yeni anime kayıtları ekleyin. Her anime için:
- `id`: `aniarsiv:` ile başlayan benzersiz kimlik
- `name`: anime adı
- `poster`: herkese açık poster URL'si (varsa)
- `episodes`: bölüm listesi
- `streams`: yalnızca doğrudan oynatmaya izin verilen medya URL'leri

Örnek bölüm:
```json
{
  "id": "2",
  "title": "2. Bölüm",
  "season": 1,
  "number": 2,
  "streams": [
    {
      "name": "Resmî kaynak",
      "url": "https://example.org/path/video.mp4"
    }
  ]
}
```

## GitHub + Render
1. Bu klasörü GitHub'da yeni bir depoya yükleyin.
2. Render hesabında **New → Web Service** seçin.
3. GitHub deposunu bağlayın.
4. `render.yaml` ayarlarını kullanın ve Free planı seçin.
5. Deploy tamamlanınca `https://<servis-adı>.onrender.com/manifest.json` adresini Stremio'ya ekleyin.

Render ücretsiz web servisleri 15 dakika istek almazsa uykuya geçer; ilk sonraki istek yaklaşık bir dakika sürebilir. Ücretsiz hizmet test ve hobi kullanımı içindir; kalıcı çalışma garantisi yoktur.

## Lisans / kaynak kullanımı
Bu depo AniArşiv ile resmî olarak ilişkili değildir. Yalnızca erişim izni olan katalog verileri ve doğrudan oynatma kaynakları entegre edilmelidir.
