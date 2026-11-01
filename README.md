# AnimeMio TürkAnime Arşivi v0.2.0

Stremio addon using the user-provided TurkAnimeTV archive SQLite database, converted to two JSON datasets. Includes 6,107 anime and 71,694 episodes. No video URLs are distributed or exposed: stream results are empty pending verification of rights, availability and compatibility. This is NOT a live AniArşiv scraper.

## Deploy to existing GitHub/Render
Upload the contents of this ZIP to the root of the existing `animemio` repository (not the enclosing folder). In GitHub web UI, use Add file > Upload files, and commit. Existing `addon.js` may remain but is not used; Render Start Command MUST be `npm start`. This project uses Node built-ins only and no external npm packages.

Manifest: `https://animemio.onrender.com/manifest.json`
Catalog: `/catalog/series/turkanime-archive.json`
Search: `/catalog/series/turkanime-archive/search=naruto.json`
Meta example: `/meta/series/turkanime:1.json`

Note: existing addon ID is preserved (`org.aniarsiv.stremio`) to reduce reinstall friction, but Stremio clients may cache old manifest/catalog and require reinstallation or refresh. Existing AniArşiv catalog is deliberately not included in this version; it can be added later.

The archive's software license does not grant redistribution rights for third-party media or images. Poster URLs are external metadata and may break.
