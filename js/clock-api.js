import { DEFAULT_API_BASE_URL, normalizeBaseUrl } from "./config.js";
import { createTokenStore } from "./core/token-store.js";
import { createHealthApi } from "./api/health-api.js";
import { createAuthApi } from "./api/auth-api.js";
import { createEventsApi } from "./api/events-api.js";
import { createBroadcastApi } from "./api/broadcast-api.js";

export function createClockApi(options = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl || DEFAULT_API_BASE_URL);
  const tokenStore = createTokenStore(options.tokenStorageKey);

  const auth = createAuthApi({ baseUrl, tokenStore });
  const health = createHealthApi({ baseUrl });
  const events = createEventsApi({ baseUrl });
  const broadcast = createBroadcastApi({ baseUrl, tokenStore });

  return {
    baseUrl,
    auth,
    health,
    events,
    broadcast,
  };
}
