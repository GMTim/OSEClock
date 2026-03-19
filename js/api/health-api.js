import { buildApiUrl } from "../config.js";
import { ajaxRequest } from "../core/jquery-client.js";

export function createHealthApi({ baseUrl }) {
  return {
    async getHealth() {
      const response = await ajaxRequest({
        url: buildApiUrl(baseUrl, "/health"),
        method: "GET",
        dataType: "json",
      });

      return response.data;
    },
  };
}
