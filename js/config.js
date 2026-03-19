export const DEFAULT_API_BASE_URL = "https://rpgclockapi2.bunchofbull.net";

export function normalizeBaseUrl(baseUrl = DEFAULT_API_BASE_URL) {
  return String(baseUrl).replace(/\/+$/, "");
}

export function buildApiUrl(baseUrl, path, query = {}) {
  const url = new URL(`${normalizeBaseUrl(baseUrl)}${path}`);

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}
