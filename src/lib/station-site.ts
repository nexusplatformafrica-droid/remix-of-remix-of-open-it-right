/**
 * The station's public website. The playout engine (Railway or any server) downloads its
 * program from here and talks to the engine API here, so the setup guide always shows this
 * address — even when staff open Settings from the Lovable preview.
 */
export const STATION_SITE_URL = "https://moviemaxtv.luofilm.site";
export const ENGINE_API_URL = `${STATION_SITE_URL}/api/public/engine/v1`;
export const ENGINE_FILE_URL = `${STATION_SITE_URL}/engine/movie-max-engine.mjs`;
