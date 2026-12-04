import { useCallback, useEffect, useRef, useState } from "react";
import type { FlyingGroup } from "../data/flyingGroups";
import { fetchPhotoPage, type SpeciesPhoto } from "../lib/gbif";

type PhotoState = {
  photos: SpeciesPhoto[];
  loading: boolean;
  initialLoading: boolean;
  hasMore: boolean;
  error: boolean;
};

const INITIAL: PhotoState = {
  photos: [],
  loading: true,
  initialLoading: true,
  hasMore: true,
  error: false,
};

export function useGroupPhotos(countryCode: string, group: FlyingGroup | null) {
  const [state, setState] = useState<PhotoState>(INITIAL);
  const loadingRef = useRef(false);
  const cursorRef = useRef(0);
  const generationRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(
    async (wanted: number, initial: boolean, generation: number, controller: AbortController) => {
      if (!group || loadingRef.current) return;
      loadingRef.current = true;
      if (!initial) {
        setState((current) => ({ ...current, loading: true, error: false }));
      }

      let cursor = cursorRef.current;
      let collected: SpeciesPhoto[] = [];
      let hasMore = true;
      let loops = 0;

      try {
        while (collected.length < wanted && loops < 4 && hasMore) {
          const page = await fetchPhotoPage(
            countryCode,
            group,
            cursor,
            wanted - collected.length,
            controller.signal,
          );
          if (generation !== generationRef.current) return;
          collected = [...collected, ...page.photos];
          cursor = page.nextCursor ?? cursor;
          hasMore = page.nextCursor !== null;
          loops += 1;
          if (page.photos.length === 0 && page.nextCursor === null) break;
        }

        if (generation !== generationRef.current) return;
        cursorRef.current = cursor;

        setState((current) => {
          const seen = new Set(current.photos.map((photo) => photo.identifier));
          const merged = [
            ...current.photos,
            ...collected.filter((photo) => !seen.has(photo.identifier)),
          ];
          return {
            photos: merged,
            loading: false,
            initialLoading: false,
            hasMore,
            error: false,
          };
        });
      } catch {
        if (controller.signal.aborted || generation !== generationRef.current) return;
        setState((current) => ({ ...current, loading: false, initialLoading: false, error: true }));
      } finally {
        if (generation === generationRef.current) loadingRef.current = false;
      }
    },
    [countryCode, group],
  );

  useEffect(() => {
    if (!group) {
      setState({ ...INITIAL, loading: false, initialLoading: false, hasMore: false });
      return;
    }

    generationRef.current += 1;
    const generation = generationRef.current;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    loadingRef.current = false;
    cursorRef.current = 0;
    setState(INITIAL);

    void load(10, true, generation, controller);

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryCode, group?.id]);

  const loadMore = useCallback(() => {
    if (!group || loadingRef.current || !state.hasMore) return;
    const controller = abortRef.current;
    if (!controller) return;
    void load(10, false, generationRef.current, controller);
  }, [group, load, state.hasMore]);

  const retry = useCallback(() => {
    if (!group) return;
    const controller = abortRef.current;
    if (!controller) return;
    const initial = state.photos.length === 0;
    if (initial) {
      cursorRef.current = 0;
      setState((current) => ({ ...current, initialLoading: true, error: false }));
    }
    void load(10, initial, generationRef.current, controller);
  }, [group, load, state.photos.length]);

  return { ...state, loadMore, retry };
}
