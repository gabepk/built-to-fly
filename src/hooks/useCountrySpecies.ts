import { useCallback, useEffect, useMemo, useState } from "react";
import { LUXEMBOURG_SEED } from "../data/luxembourgCounts";
import type { FlyingGroup } from "../data/flyingGroups";
import { fetchSpecies } from "../lib/gbif";

export type CountrySpeciesEntry = {
  status: "loading" | "ready" | "error";
  species: number;
};

type CachedCount = {
  species: number;
};

/**
 * Luxembourg counts are shipped with the site, so the first bubble paints
 * immediately while the rest of the viewport is counted live.
 */
const cache = new Map<string, CachedCount>(
  Object.entries(LUXEMBOURG_SEED).map(([groupId, result]) => [
    `${groupId}:LU`,
    { species: result.species.length },
  ]),
);

const keyFor = (groupId: string, country: string) => `${groupId}:${country}`;

type CountState = {
  groupId: string;
  entries: Record<string, CountrySpeciesEntry>;
};

export function useCountrySpecies(group: FlyingGroup, countries: string[]) {
  const [version, setVersion] = useState(0);
  const countryKey = countries.join("|");

  const [state, setState] = useState<CountState>(() => ({
    groupId: group.id,
    entries: {},
  }));

  useEffect(() => {
    const entries: Record<string, CountrySpeciesEntry> = {};
    const missing: string[] = [];

    for (const code of countries) {
      const cached = cache.get(keyFor(group.id, code));
      if (cached) {
        entries[code] = { status: "ready", ...cached };
      } else {
        entries[code] = { status: "loading", species: 0 };
        missing.push(code);
      }
    }

    setState({ groupId: group.id, entries });
    if (missing.length === 0) return;

    const controller = new AbortController();
    let active = true;

    // Luxembourg is always the anchor, then the rest of the viewport follows
    // in the order the map supplied (nearest country first).
    const queue = [...missing];
    const luxembourgIndex = queue.indexOf("LU");
    if (luxembourgIndex > 0) {
      queue.splice(luxembourgIndex, 1);
      queue.unshift("LU");
    }

    (async () => {
      for (const code of queue) {
        if (!active) return;
        try {
          const result = await fetchSpecies(code, group.gbif, controller.signal);
          if (!active) return;
          const count = { species: result.species.length };
          cache.set(keyFor(group.id, code), count);
          setState((current) =>
            current.groupId !== group.id
              ? current
              : {
                  ...current,
                  entries: {
                    ...current.entries,
                    [code]: { status: "ready", ...count },
                  },
                },
          );
        } catch {
          if (!active || controller.signal.aborted) return;
          setState((current) =>
            current.groupId !== group.id
              ? current
              : {
                  ...current,
                  entries: {
                    ...current.entries,
                    [code]: { status: "error", species: 0 },
                  },
                },
          );
        }
      }
    })();

    return () => {
      active = false;
      controller.abort();
    };
    // countryKey captures the list; group.id captures the taxon.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group.id, countryKey, version]);

  const retry = useCallback(
    (code: string) => {
      cache.delete(keyFor(group.id, code));
      setState((current) => ({
        ...current,
        entries: {
          ...current.entries,
          [code]: { status: "loading", species: 0 },
        },
      }));
      setVersion((current) => current + 1);
    },
    [group.id],
  );

  const entries = useMemo(
    () => (state.groupId === group.id ? state.entries : {}),
    [group.id, state],
  );

  const ready = useMemo(
    () => countries.filter((code) => entries[code]?.status === "ready").length,
    [countries, entries],
  );

  return { entries, ready, retry };
}
