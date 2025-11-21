import { useEffect } from "react";

export function usePersistedFilters<T>(storageKey: string, value: T) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // Intentionally ignored
    }
  }, [storageKey, value]);
}
