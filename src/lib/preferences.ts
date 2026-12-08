import { useSyncExternalStore } from "react";

export type Preference = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => boolean;
  getServerSnapshot: () => boolean;
  set: (value: boolean) => void;
};

/**
 * A boolean kept in localStorage. The server snapshot is always the fallback,
 * so the static HTML and the first client render match and the stored value
 * arrives right after hydration.
 */
export function createPreference(storageKey: string, fallback: boolean): Preference {
  const listeners = new Set<() => void>();
  // The last choice made on this page, used when storage is blocked.
  let chosen: boolean | null = null;

  function read(): boolean {
    try {
      const stored = window.localStorage.getItem(storageKey);
      return stored === null ? (chosen ?? fallback) : stored === "1";
    } catch {
      // Storage can be blocked (private mode, strict cookie settings).
      return chosen ?? fallback;
    }
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey) listener();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    getSnapshot: read,
    getServerSnapshot: () => fallback,
    set(value) {
      chosen = value;
      try {
        window.localStorage.setItem(storageKey, value ? "1" : "0");
      } catch {
        // Storage is blocked: the choice still applies until the page reloads.
      }
      listeners.forEach((listener) => listener());
    },
  };
}

export const keySoundPreference = createPreference("htsecurity:key-sound", false);
export const shortcutsPreference = createPreference("htsecurity:shortcuts", true);

export function usePreference(preference: Preference): boolean {
  return useSyncExternalStore(
    preference.subscribe,
    preference.getSnapshot,
    preference.getServerSnapshot,
  );
}
