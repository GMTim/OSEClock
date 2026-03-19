import { buildApiUrl } from "../config.js";
import { ajaxRequest } from "../core/jquery-client.js";

export function createAuthApi({ baseUrl, tokenStore }) {
  return {
    async login(password) {
      const response = await ajaxRequest({
        url: buildApiUrl(baseUrl, "/login"),
        method: "POST",
        contentType: "application/json",
        dataType: "json",
        data: JSON.stringify({ password }),
      });

      if (response.data?.token) {
        tokenStore.set(response.data.token);
      }

      return response.data;
    },

    getToken() {
      return tokenStore.get();
    },

    setToken(token) {
      tokenStore.set(token);
    },

    clearToken() {
      tokenStore.clear();
    },
  };
}
