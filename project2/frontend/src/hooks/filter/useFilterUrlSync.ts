// hooks/useFilterUrlSync.ts
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import type { TurType } from "../trips/useTurer";

type UrlSyncArgs = {
  setQ: (q: string) => void;
  setType: (t: TurType | undefined) => void;
};

export function useFilterUrlSync({ setQ, setType }: UrlSyncArgs) {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const rawQ = searchParams.get("q");
    const rawType = searchParams.get("type");

    if (rawQ === null && rawType === null) return;

    if (rawQ !== null) {
      setQ(rawQ.trim());
    }

    if (rawType !== null) {
      const typeUrl = rawType.toUpperCase() as TurType;
      setType(typeUrl);
    }
  }, [searchParams, setQ, setType]);
}
