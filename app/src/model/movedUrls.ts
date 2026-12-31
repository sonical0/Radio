// Fin décembre 2026, stations.fallout.radio a cessé de répondre : les mêmes stations
// vivent sur radio.fallout.radio, sous d'autres noms courts et d'autres numéros.
//
// L'URL du flux est la clé de tout ce que l'app range (favoris, gains, réveils,
// historique, temps d'écoute, dernière station) et de ses sauvegardes exportées.
// Changer stations.json seul aurait donc tout détaché. La traduction porte sur le
// texte brut, à la lecture : une seule règle couvre valeurs, clés d'objet et
// fichiers importés, et un second passage ne change rien.

const OLD_BASE = 'https://stations.fallout.radio/listen/';
const NEW_BASE = 'https://radio.fallout.radio/listen/';

const MOVED: [string, string][] = [
  ['fallout_3_-_galaxy_news_radio', 'galaxy-news-radio'],
  ['fallout_3_-_enclave_radio', 'enclave-radio'],
  ['fallout_3_-_agathas_station', 'agatha-station'],
  ['fallout_3_-_vault_101_pa_system', 'vault-101-pa'],
  ['fallout_new_vegas_-_mojave_music_radio', 'fallout_nv_-_mojave_music'],
  ['fallout_new_vegas_-_radio_new_vegas', 'radio-vegas'],
  ['fallout_new_vegas_-_mysterious_broadcast', 'mysterious-broadcast'],
  ['fallout_new_vegas_-_black_mountain_radio', 'black-mountain'],
  ['fallout_4_-_diamond_city_radio', 'diamond-city-radio'],
  ['fallout_4_-_classical_radio', 'classical-radio'],
  ['fallout_76_-_pirate_radio', 'pirate-radio'],
];

/** Remplace, dans une URL ou un JSON brut, les anciennes adresses par les nouvelles. */
export function followMovedUrls(text: string): string {
  if (!text.includes(OLD_BASE)) return text;
  let out = text;
  for (const [from, to] of MOVED) {
    out = out.split(OLD_BASE + from + '/').join(NEW_BASE + to + '/');
  }
  return out;
}

/** Une fiche de titres sur l'ancien domaine : morte, et ses numéros ont changé. */
export function isDeadMetaUrl(url: string): boolean {
  return url.startsWith('https://stations.fallout.radio/');
}
