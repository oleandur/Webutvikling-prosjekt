import { useState, useEffect } from "react";

export function useSessionStorageState<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return defaultValue;
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return defaultValue;
      return { ...defaultValue, ...JSON.parse(raw) };
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    sessionStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  const clear = () => {
    sessionStorage.removeItem(key);
    setValue(defaultValue);
  };

  return { value, setValue, clear } as const;
}
