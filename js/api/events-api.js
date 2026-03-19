import { buildApiUrl } from "../config.js";
import { normalizeGame } from "../models/game-models.js";

function parseEventData(event) {
  if (!event?.data) {
    return null;
  }

  try {
    return JSON.parse(event.data);
  } catch (_error) {
    return event.data;
  }
}

export function createEventsApi({ baseUrl }) {
  return {
    subscribe(gameId, handlers = {}) {
      if (!gameId) {
        throw new Error("A gameId is required to subscribe to events.");
      }

      const eventSource = new EventSource(
        buildApiUrl(baseUrl, "/events", { gameId }),
      );

      if (typeof handlers.onOpen === "function") {
        eventSource.onopen = handlers.onOpen;
      }

      if (typeof handlers.onError === "function") {
        eventSource.onerror = handlers.onError;
      }

      if (typeof handlers.onMessage === "function") {
        eventSource.onmessage = (event) => {
          handlers.onMessage(parseEventData(event), event);
        };
      }

      ["connected", "game"].forEach((eventName) => {
        eventSource.addEventListener(eventName, (event) => {
          let data = parseEventData(event);

          if (eventName === "game" && data) {
            data = normalizeGame(data);
          }

          if (typeof handlers.onEvent === "function") {
            handlers.onEvent(eventName, data, event);
          }
        });
      });

      return {
        source: eventSource,
        close() {
          eventSource.close();
        },
      };
    },
  };
}
