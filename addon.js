'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { addonBuilder, serveHTTP } = require('stremio-addon-sdk');

const DATA_FILE = path.join(__dirname, 'data', 'anime.json');
const PORT = Number(process.env.PORT || 7000);

function loadAnime() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Anime data could not be read:', error.message);
    return [];
  }
}

function toMeta(anime) {
  return {
    id: anime.id,
    type: 'series',
    name: anime.name,
    poster: anime.poster || undefined,
    description: anime.description || 'Açıklama henüz eklenmedi.',
    genres: Array.isArray(anime.genres) ? anime.genres : [],
    videos: (anime.episodes || []).map((episode, index) => ({
      id: `${anime.id}:${episode.id || index + 1}`,
      title: episode.title || `Bölüm ${index + 1}`,
      season: Number(episode.season || 1),
      episode: Number(episode.number || index + 1),
      released: episode.released || undefined
    }))
  };
}

const builder = new addonBuilder({
  id: 'org.aniarsiv.stremio',
  version: '0.1.0',
  name: 'AniArşiv Anime',
  description: 'AniArşiv anime kataloğu prototipi',
  resources: ['catalog', 'meta', 'stream'],
  types: ['series'],
  idPrefixes: ['aniarsiv:'],
  catalogs: [{
    type: 'series',
    id: 'aniarsiv-catalog',
    name: 'AniArşiv',
    extra: [{ name: 'search', isRequired: false }]
  }]
});

builder.defineCatalogHandler(({ extra }) => {
  const query = String(extra?.search || '').trim().toLocaleLowerCase('tr');
  const metas = loadAnime()
    .filter(item => !query || String(item.name || '').toLocaleLowerCase('tr').includes(query))
    .map(item => ({
      id: item.id,
      type: 'series',
      name: item.name,
      poster: item.poster || undefined,
      description: item.description || undefined,
      genres: item.genres || []
    }));
  return Promise.resolve({ metas });
});

builder.defineMetaHandler(({ id }) => {
  const anime = loadAnime().find(item => item.id === id);
  return Promise.resolve({ meta: anime ? toMeta(anime) : null });
});

builder.defineStreamHandler(({ id }) => {
  // Only explicitly supplied, authorized direct playback URLs are returned.
  // A site's watch-page URL is not itself a playable media URL.
  const parts = String(id || '').split(':');
  const animeId = parts.slice(0, 2).join(':');
  const episodeId = parts.slice(2).join(':');
  const anime = loadAnime().find(item => item.id === animeId);
  const episode = anime?.episodes?.find((ep, index) =>
    String(ep.id || index + 1) === episodeId
  );

  const streams = (episode?.streams || [])
    .filter(stream => stream && /^https?:\/\//i.test(stream.url || ''))
    .map(stream => ({
      name: stream.name || 'AniArşiv kaynak',
      title: stream.title || 'Doğrudan oynatma',
      url: stream.url,
      behaviorHints: stream.behaviorHints || undefined
    }));

  return Promise.resolve({ streams });
});

serveHTTP(builder.getInterface(), { port: PORT });
console.log(`AniArşiv Stremio addon listening on port ${PORT}`);
