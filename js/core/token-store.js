export function createTokenStore(storageKey = "rpgClockApiToken") {
  let memoryToken = null;

  function canUseStorage() {
    return typeof window !== "undefined" && !!window.localStorage;
  }

  return {
    get() {
      if (canUseStorage()) {
        return window.localStorage.getItem(storageKey);
      }

      return memoryToken;
    },

    set(token) {
      if (canUseStorage()) {
        window.localStorage.setItem(storageKey, token);
      } else {
        memoryToken = token;
      }
    },

    clear() {
      if (canUseStorage()) {
        window.localStorage.removeItem(storageKey);
      } else {
        memoryToken = null;
      }
    },
  };
}
