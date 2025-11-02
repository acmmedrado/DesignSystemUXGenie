const TOKEN_STORAGE_KEY = "genie-ux:auth-token";

const isBrowser = typeof window !== "undefined";

type BrowserStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export type StoredTokenLocation = "local" | "session";

interface StoredToken {
  value: string;
  location: StoredTokenLocation;
}

function getStorage(type: StoredTokenLocation): BrowserStorage | null {
  if (!isBrowser) {
    return null;
  }

  return type === "local" ? window.localStorage : window.sessionStorage;
}

function getTokenFrom(type: StoredTokenLocation): string | null {
  const storage = getStorage(type);
  return storage?.getItem(TOKEN_STORAGE_KEY) ?? null;
}

export function getStoredToken(): StoredToken | null {
  if (!isBrowser) {
    return null;
  }

  const localToken = getTokenFrom("local");

  if (localToken) {
    return { value: localToken, location: "local" };
  }

  const sessionToken = getTokenFrom("session");

  if (sessionToken) {
    return { value: sessionToken, location: "session" };
  }

  return null;
}

export function storeAuthToken(token: string, remember: boolean) {
  if (!isBrowser) {
    return;
  }

  const primaryStorage = remember ? window.localStorage : window.sessionStorage;
  const secondaryStorage = remember ? window.sessionStorage : window.localStorage;

  primaryStorage.setItem(TOKEN_STORAGE_KEY, token);
  secondaryStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function clearAuthToken() {
  if (!isBrowser) {
    return;
  }

  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function isTokenPersistedInLocalStorage(): boolean {
  if (!isBrowser) {
    return false;
  }

  return window.localStorage.getItem(TOKEN_STORAGE_KEY) != null;
}

export { TOKEN_STORAGE_KEY };
