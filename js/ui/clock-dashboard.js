function escapeHtml(value) {
  return $("<div>").text(value).html();
}

function clampSegments(value, max) {
  return Math.max(0, Math.min(value, max));
}

function getAssetPath(clock) {
  const colorKey = String(clock.color).trim().toLowerCase();

  if ([4, 6, 8].includes(clock.totalSegments)) {
    return `./assets/tavern-clocks/${colorKey}-${clock.totalSegments}.svg`;
  }

  return null;
}

function renderInlineInfoButton(label, value, panelId) {
  return `
    <span class="inline-info">
      <button
        type="button"
        class="inline-info__toggle"
        aria-label="Show ${escapeHtml(label)}"
        aria-expanded="false"
        aria-controls="${escapeHtml(panelId)}"
        title="${escapeHtml(label)}"
      >
        <span class="inline-info__icon" aria-hidden="true">i</span>
      </button>
      <span id="${escapeHtml(panelId)}" class="inline-info__panel" hidden>
        <strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}
      </span>
    </span>
  `;
}

function renderClockIllustration(clock) {
  const filledSegments = clampSegments(clock.filledSegments, clock.totalSegments);
  const emptySegments = Math.max(0, clock.totalSegments - filledSegments);
  const assetPath = getAssetPath(clock);

  if (!assetPath) {
    const filled = Array.from({ length: filledSegments }, () => {
      return `<span class="clock-segment filled" style="--clock-color: ${escapeHtml(clock.color)};"></span>`;
    }).join("");

    const empty = Array.from({ length: emptySegments }, () => {
      return '<span class="clock-segment"></span>';
    }).join("");

    return `
      <div class="clock-visual clock-visual--fallback" aria-label="Clock progress for ${escapeHtml(clock.title)}">
        ${filled}${empty}
      </div>
    `;
  }

  const emptyOverlay = Array.from({ length: emptySegments }, () => {
    return '<span class="clock-asset__empty-segment"></span>';
  }).join("");

  return `
    <div class="clock-asset-wrap">
      <div
        class="clock-asset"
        style="--segment-count: ${clock.totalSegments};"
        aria-label="Clock progress for ${escapeHtml(clock.title)}"
      >
        <img src="${escapeHtml(assetPath)}" alt="">
        <div class="clock-asset__empty-overlay" aria-hidden="true">
          ${emptyOverlay}
        </div>
      </div>
    </div>
  `;
}

function renderClock(clock) {
  return `
    <article class="clock-card">
      <div class="clock-card__body">
        <header>
          <div class="title-row">
            <strong>${escapeHtml(clock.title)}</strong>
            ${renderInlineInfoButton("Clock ID", clock.id, `clock-id-${escapeHtml(clock.id)}`)}
          </div>
        </header>
        ${renderClockIllustration(clock)}
        <p class="clock-meta">
          <span>${clock.filledSegments}/${clock.totalSegments} segments</span>
        </p>
      </div>
    </article>
  `;
}

function renderClockGroup(clockGroup) {
  const clocks = clockGroup.clocks.map(renderClock).join("");

  return `
    <section class="clock-group">
      <header class="group-header">
        <div>
          <div class="title-row">
            <h3>${escapeHtml(clockGroup.title)}</h3>
            ${renderInlineInfoButton("Clock Group ID", clockGroup.id, `clock-group-id-${escapeHtml(clockGroup.id)}`)}
          </div>
        </div>
        <small>${clockGroup.clocks.length} clock${clockGroup.clocks.length === 1 ? "" : "s"}</small>
      </header>
      <div class="clock-grid">
        ${clocks}
      </div>
    </section>
  `;
}

export function createClockDashboard(selectors = {}) {
  const $gameId = $(selectors.gameId || "[data-role='game-id']");
  const $gameTitle = $(selectors.gameTitle || "[data-role='game-title']");
  const $gameTagline = $(selectors.gameTagline || "[data-role='game-tagline']");
  const $status = $(selectors.status || "[data-role='connection-status']");
  const $updatedAt = $(selectors.updatedAt || "[data-role='updated-at']");
  const $content = $(selectors.content || "[data-role='clock-groups']");

  return {
    setGameId(gameId) {
      $gameId.text(gameId);
    },

    setGameTitle(title) {
      if (title) {
        $gameTitle.text(title);
      }
    },

    setGameTagline(tagline) {
      if (tagline) {
        $gameTagline.text(tagline);
      }
    },

    setStatus(message, state = "info") {
      $status
        .attr("data-state", state)
        .text(message);
    },

    setUpdatedAt(date = new Date()) {
      $updatedAt.text(date.toLocaleTimeString());
    },

    renderGame(game) {
      this.setGameTitle(game.title);
      this.setGameTagline(game.tagline);

      if (!game?.clockGroups?.length) {
        $content.html(`
          <article>
            <p>No clocks have been published for this game yet.</p>
          </article>
        `);
        return;
      }

      $content.html(game.clockGroups.map(renderClockGroup).join(""));
    },

    renderError(message) {
      $content.html(`
        <article aria-live="polite">
          <p>${escapeHtml(message)}</p>
        </article>
      `);
    },
  };
}
