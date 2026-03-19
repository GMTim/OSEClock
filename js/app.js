import { createClockApi } from "./clock-api.js";
import { createClockDashboard } from "./ui/clock-dashboard.js";

const GAME_ID = "bbc653f8-01a2-4f2b-a9c0-9f885c681adc";

const clockApi = createClockApi();
const dashboard = createClockDashboard();
const $statusToggle = $(".status-drawer__toggle");
const $statusPanel = $("#connection-details-panel");

window.createClockApi = createClockApi;
window.clockApi = clockApi;

dashboard.setGameId(GAME_ID);
dashboard.setStatus("Checking API health...");

function setStatusDrawerOpen(isOpen) {
  $statusToggle.attr("aria-expanded", String(isOpen));
  $statusPanel.prop("hidden", !isOpen);
}

function setInlineInfoOpen($toggle, isOpen) {
  const $panel = $toggle.siblings(".inline-info__panel").first();

  $toggle.attr("aria-expanded", String(isOpen));
  $panel.prop("hidden", !isOpen);
}

$statusToggle.on("click", () => {
  const isOpen = $statusToggle.attr("aria-expanded") === "true";
  setStatusDrawerOpen(!isOpen);
});

$(document).on("click", ".inline-info__toggle", function () {
  const $toggle = $(this);
  const isOpen = $toggle.attr("aria-expanded") === "true";

  $(".inline-info__toggle").not($toggle).each(function () {
    setInlineInfoOpen($(this), false);
  });

  setInlineInfoOpen($toggle, !isOpen);
});

$(document).on("click", (event) => {
  if (!$(event.target).closest(".inline-info").length) {
    $(".inline-info__toggle").each(function () {
      setInlineInfoOpen($(this), false);
    });
  }

  if (!$(event.target).closest(".status-drawer").length) {
    setStatusDrawerOpen(false);
  }
});

async function boot() {
  try {
    await clockApi.health.getHealth();
    dashboard.setStatus("API healthy. Waiting for live clock updates...", "success");
  } catch (error) {
    dashboard.setStatus(`Health check failed: ${error.message}`, "warning");
  }

  clockApi.events.subscribe(GAME_ID, {
    onOpen() {
      dashboard.setStatus("Connected. Listening for live game updates.", "success");
    },
    onError() {
      dashboard.setStatus("Connection interrupted. The browser will keep retrying.", "warning");
    },
    onEvent(eventName, data) {
      if (eventName === "connected") {
        dashboard.setStatus(`Subscribed to game ${GAME_ID}. Waiting for updates...`, "success");
        return;
      }

      if (eventName === "game") {
        dashboard.renderGame(data);
        dashboard.setUpdatedAt(new Date());
        dashboard.setStatus(`Live update received for ${data.title}.`, "success");
      }
    },
  });
}

boot().catch((error) => {
  dashboard.setStatus(`Unable to start the live view: ${error.message}`, "warning");
  dashboard.renderError(error.message);
});

console.info("Clock API client ready on window.clockApi", {
  baseUrl: clockApi.baseUrl,
});
