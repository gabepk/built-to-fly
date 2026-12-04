import type { FlyingGroup, GbifFilter } from "../data/flyingGroups";

const API = "https://api.gbif.org/v1/occurrence/search";

export type SpeciesFacet = {
  speciesKey: number;
  count: number;
};

export type SpeciesResult = {
  totalRecords: number;
  species: SpeciesFacet[];
};

export type SpeciesPhoto = {
  id: string;
  scientificName: string;
  identifier: string;
  pageUrl?: string;
  license?: string;
  creator?: string;
  publisher?: string;
};

export type PhotoPage = {
  photos: SpeciesPhoto[];
  nextCursor: number | null;
};

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  name: string;
};

function queryFor(country: string, filter: GbifFilter): URLSearchParams {
  const params = new URLSearchParams({
    country,
    occurrenceStatus: "PRESENT",
  });
  if (filter.taxonKey) params.set("taxonKey", String(filter.taxonKey));
  if (filter.q) params.set("q", filter.q);
  return params;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

/**
 * GBIF rate-limits bursts of requests from the same browser. All requests are
 * queued with a small gap, and 429 responses are retried with a backoff.
 */
let requestQueue: Promise<void> = Promise.resolve();
const REQUEST_GAP_MS = 450;

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const run = requestQueue.then(async () => {
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    await sleep(REQUEST_GAP_MS, signal);

    let lastError: unknown = new Error("GBIF request failed");
    for (let attempt = 0; attempt < 4; attempt += 1) {
      try {
        const response = await fetch(url, { signal });
        if (response.status === 429) {
          const retryAfter = Number(response.headers.get("retry-after"));
          lastError = new Error("GBIF rate limit reached");
          await sleep(
            Number.isFinite(retryAfter) && retryAfter > 0
              ? retryAfter * 1000
              : 1600 * (attempt + 1),
            signal,
          );
          continue;
        }
        if (!response.ok) {
          throw new Error(`GBIF request failed (${response.status})`);
        }
        return (await response.json()) as T;
      } catch (error) {
        if (signal?.aborted) throw error;
        lastError = error;
        await sleep(700 * (attempt + 1), signal);
      }
    }
    throw lastError;
  });

  requestQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

type FacetResponse = {
  count: number;
  facets?: Array<{ field: string; counts?: Array<{ name: string; count: number }> }>;
};

const FACET_PAGE_SIZE = 1000;

async function fetchSpeciesFacetPage(
  country: string,
  filter: GbifFilter,
  offset: number,
  signal?: AbortSignal,
): Promise<FacetResponse> {
  const params = queryFor(country, filter);
  params.set("limit", "0");
  params.set("facet", "speciesKey");
  params.set("facetLimit", String(FACET_PAGE_SIZE));
  params.set("facetMincount", "1");
  params.set("facetOffset", String(offset));

  return getJson<FacetResponse>(`${API}?${params.toString()}`, signal);
}

/**
 * Number of species in a group for a country. GBIF returns one facet entry per
 * speciesKey, capped at 1,000 entries per response, so the facet is paged until
 * every species key has been collected.
 */
export async function fetchSpecies(
  country: string,
  filter: GbifFilter,
  signal?: AbortSignal,
): Promise<SpeciesResult> {
  const byKey = new Map<number, number>();
  let totalRecords = 0;
  let offset = 0;

  for (let pageIndex = 0; pageIndex < 10; pageIndex += 1) {
    const data = await fetchSpeciesFacetPage(country, filter, offset, signal);
    if (pageIndex === 0) totalRecords = data.count ?? 0;
    if (totalRecords === 0) break;

    const facet = data.facets?.find((entry) => entry.field === "SPECIES_KEY");
    const counts = facet?.counts ?? [];

    for (const entry of counts) {
      const speciesKey = Number(entry.name);
      if (Number.isFinite(speciesKey) && !byKey.has(speciesKey)) {
        byKey.set(speciesKey, entry.count);
      }
    }

    if (counts.length < FACET_PAGE_SIZE) break;
    offset += FACET_PAGE_SIZE;
  }

  const species = [...byKey.entries()]
    .map(([speciesKey, count]) => ({ speciesKey, count }))
    .sort((a, b) => b.count - a.count);

  return { totalRecords, species };
}

type CountOptions = {
  signal?: AbortSignal;
  concurrency?: number;
  onResult?: (groupId: string, result: SpeciesResult) => void;
};

export type CountsResponse = {
  results: Record<string, SpeciesResult>;
  failed: string[];
};

/**
 * Counts several groups with a small worker pool, so we do not send two dozen
 * facet requests to GBIF at once. Successful groups are reported immediately.
 */
export async function fetchSpeciesCounts(
  country: string,
  groups: FlyingGroup[],
  { signal, concurrency = 3, onResult }: CountOptions = {},
): Promise<CountsResponse> {
  const results: Record<string, SpeciesResult> = {};
  const failed: string[] = [];
  let cursor = 0;

  async function worker() {
    while (cursor < groups.length) {
      if (signal?.aborted) return;
      const group = groups[cursor];
      cursor += 1;
      try {
        const result = await fetchSpecies(country, group.gbif, signal);
        results[group.id] = result;
        onResult?.(group.id, result);
      } catch {
        if (signal?.aborted) return;
        failed.push(group.id);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, groups.length) }, () => worker()),
  );

  return { results, failed };
}

function photoFromOccurrence(occurrence: Record<string, unknown>): SpeciesPhoto | null {
  const media = Array.isArray(occurrence.media)
    ? (occurrence.media as Array<Record<string, unknown>>)
    : [];
  const image = media.find(
    (item) => item.type === "StillImage" && typeof item.identifier === "string",
  );
  if (!image) return null;

  const identifier = String(image.identifier);
  return {
    id: `${String(occurrence.key ?? identifier)}-${identifier.slice(-24)}`,
    scientificName:
      String(occurrence.acceptedScientificName ?? occurrence.scientificName ?? "Unknown species"),
    identifier,
    pageUrl: typeof image.references === "string" ? image.references : undefined,
    license: typeof image.license === "string" ? image.license : undefined,
    creator: typeof image.creator === "string" ? image.creator : undefined,
    publisher: typeof image.publisher === "string" ? image.publisher : undefined,
  };
}

/**
 * A page of photos for a group. Uses occurrence-level paging so the caller can
 * append more photos as the user scrolls.
 */
export async function fetchPhotoPage(
  country: string,
  group: FlyingGroup,
  cursor = 0,
  wanted = 10,
  signal?: AbortSignal,
): Promise<PhotoPage> {
  const params = queryFor(country, group.gbif);
  params.set("mediaType", "StillImage");
  params.set("limit", String(Math.max(wanted * 3, 20)));
  params.set("offset", String(cursor));

  type Response = {
    results?: Array<Record<string, unknown>>;
  };

  const data = await getJson<Response>(`${API}?${params.toString()}`, signal);
  const occurrences = data.results ?? [];
  const photos: SpeciesPhoto[] = [];
  const seen = new Set<string>();

  for (const occurrence of occurrences) {
    const photo = photoFromOccurrence(occurrence);
    if (!photo || seen.has(photo.identifier)) continue;
    seen.add(photo.identifier);
    photos.push(photo);
    if (photos.length >= wanted) break;
  }

  const nextCursor = occurrences.length === 0 ? null : cursor + occurrences.length;

  return { photos, nextCursor };
}

export async function fetchMapPoints(
  country: string,
  filter: GbifFilter,
  limit = 300,
  signal?: AbortSignal,
): Promise<MapPoint[]> {
  const params = queryFor(country, filter);
  params.set("hasCoordinate", "true");
  params.set("limit", String(limit));

  type Response = {
    results?: Array<Record<string, unknown>>;
  };

  const data = await getJson<Response>(`${API}?${params.toString()}`, signal);

  return (data.results ?? []).flatMap((occurrence, index) => {
    const lat = Number(occurrence.decimalLatitude);
    const lng = Number(occurrence.decimalLongitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return [];
    return [
      {
        id: String(occurrence.key ?? `${lat}-${lng}-${index}`),
        lat,
        lng,
        name: String(
          occurrence.acceptedScientificName ?? occurrence.scientificName ?? "Unknown species",
        ),
      },
    ];
  });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en").format(value);
}

export function countryLabel(country: string): string {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(country) ?? country;
  } catch {
    return country;
  }
}
