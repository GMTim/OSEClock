function ensureArray(value, fieldName) {
  if (!Array.isArray(value)) {
    throw new Error(`${fieldName} must be an array.`);
  }

  return value;
}

export function normalizeClock(clock) {
  return {
    id: String(clock.id),
    title: String(clock.title),
    color: String(clock.color),
    filledSegments: Number(clock.filledSegments),
    totalSegments: Number(clock.totalSegments),
  };
}

export function normalizeClockGroup(clockGroup) {
  return {
    id: String(clockGroup.id),
    title: String(clockGroup.title),
    clocks: ensureArray(clockGroup.clocks, "clockGroup.clocks").map(normalizeClock),
  };
}

export function normalizeGame(game) {
  return {
    id: String(game.id),
    title: String(game.title),
    tagline: String(game.tagline),
    clockGroups: ensureArray(game.clockGroups, "game.clockGroups").map(normalizeClockGroup),
  };
}

export function validateGame(game) {
  if (!game || typeof game !== "object") {
    throw new Error("Game payload is required.");
  }

  if (!game.id) {
    throw new Error("Game payload must include an id.");
  }

  if (game.title === undefined || game.title === null) {
    throw new Error("Game payload must include a title.");
  }

  if (game.tagline === undefined || game.tagline === null) {
    throw new Error("Game payload must include a tagline.");
  }

  if (!Array.isArray(game.clockGroups)) {
    throw new Error("Game payload must include a clockGroups array.");
  }

  game.clockGroups.forEach((clockGroup, groupIndex) => {
    if (!clockGroup?.id) {
      throw new Error(`clockGroups[${groupIndex}] must include an id.`);
    }

    if (clockGroup?.title === undefined || clockGroup?.title === null) {
      throw new Error(`clockGroups[${groupIndex}] must include a title.`);
    }

    if (!Array.isArray(clockGroup.clocks)) {
      throw new Error(`clockGroups[${groupIndex}].clocks must be an array.`);
    }

    clockGroup.clocks.forEach((clock, clockIndex) => {
      if (!clock?.id) {
        throw new Error(`clockGroups[${groupIndex}].clocks[${clockIndex}] must include an id.`);
      }

      if (clock?.title === undefined || clock?.title === null) {
        throw new Error(`clockGroups[${groupIndex}].clocks[${clockIndex}] must include a title.`);
      }
    });
  });

  return normalizeGame(game);
}
