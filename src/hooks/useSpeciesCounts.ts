import { useCallback, useEffect, useState } from "react";
import { FLYING_GROUPS } from "../data/flyingGroups";
import { LUXEMBOURG_SEED } from "../data/luxembourgCounts";
import { fetchSpeciesCounts, type SpeciesResult } from "../lib/gbif";

type CountState = {
  data: Record<string, SpeciesResult>;
  loading: boolean;
  failed: string[];
  error: string | null;
};

const cache = new Map<string, Record<string, SpeciesResult>>();

function seedFor(countryCode: string) {
  return countryCode === "LU" ? LUXEMBOURG_SEED : {};
}

export function useSpeciesCounts(countryCode: string) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<CountState>(() => {
    const cached = cache.get(countryCode);
    return {
      data: { ...seedFor(countryCode), ...cached },
      loading: true,
      failed: [],
      error: null,
    };
  });

  useEffect(() => {
    const cached = cache.get(countryCode) ?? {};
    const missing = FLYING_GROUPS.filter((group) => !cached[group.id]);
    setState({
      data: { ...seedFor(countryCode), ...cached },
      loading: missing.length > 0,
      failed: [],
      error: null,
    });

    if (missing.length === 0) return;

    const controller = new AbortController();
    let active = true;

    fetchSpeciesCounts(countryCode, missing, {
      signal: controller.signal,
      concurrency: 1,
      onResult: (groupId, result) => {
        if (!active) return;
        const live = { ...(cache.get(countryCode) ?? cached), [groupId]: result };
        cache.set(countryCode, live);
        setState((current) => ({
          ...current,
          data: { ...seedFor(countryCode), ...live },
          loading: true,
        }));
      },
    })
      .then(({ failed }) => {
        if (!active) return;
        const live = cache.get(countryCode) ?? cached;
        const count = Object.keys(live).length;
        setState({
          data: { ...seedFor(countryCode), ...live },
          loading: false,
          failed,
          error: count === 0 ? "We could not reach the GBIF species index." : null,
        });
      })
      .catch(() => {
        if (!active) return;
        const live = cache.get(countryCode) ?? cached;
        setState({
          data: { ...seedFor(countryCode), ...live },
          loading: false,
          failed: FLYING_GROUPS.map((group) => group.id),
          error:
            Object.keys(live).length === 0
              ? "We could not reach the GBIF species index."
              : null,
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [countryCode, version]);

  const retry = useCallback(() => {
    const current = { ...(cache.get(countryCode) ?? {}) };
    for (const groupId of state.failed) {
      delete current[groupId];
    }
    if (Object.keys(current).length === 0) {
      cache.delete(countryCode);
    } else {
      cache.set(countryCode, current);
    }
    setVersion((currentVersion) => currentVersion + 1);
  }, [countryCode, state.failed]);

  return { ...state, retry };
}
