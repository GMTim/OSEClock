import { buildApiUrl } from "../config.js";
import { ajaxRequest } from "../core/jquery-client.js";
import { validateGame } from "../models/game-models.js";

export function createBroadcastApi({ baseUrl, tokenStore }) {
  return {
    async broadcastGame(payload, event = "game") {
      const token = tokenStore.get();

      if (!token) {
        throw new Error("An auth token is required before broadcasting.");
      }

      const response = await ajaxRequest({
        url: buildApiUrl(baseUrl, "/events/broadcast"),
        method: "POST",
        contentType: "application/json",
        dataType: "json",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: JSON.stringify({
          event,
          payload: validateGame(payload),
        }),
      });

      return response.data;
    },
  };
}
