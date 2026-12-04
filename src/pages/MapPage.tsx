import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { LatLngBounds } from "leaflet";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
  ZoomControl,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowUpRight, Layers, LoaderCircle, LocateFixed, RefreshCw } from "lucide-react";
import { GroupGlyph } from "../components/GroupGlyph";
import { COUNTRY_CENTERS } from "../data/countryCenters";
import { FLYING_GROUPS, groupById, type FlyingGroup } from "../data/flyingGroups";
import { useCountrySpecies, type CountrySpeciesEntry } from "../hooks/useCountrySpecies";
import { countryLabel, formatNumber } from "../lib/gbif";

const LUXEMBOURG = COUNTRY_CENTERS.LU;
const START_ZOOM = 6;
const MAX_COUNTRIES = 20;

type FocusTarget = { lat: number; lng: number; zoom?: number; id: number };

function compactNumber(value: number): string {
  if (value < 1000) return String(value);
  if (value < 10000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${Math.round(value / 1000)}k`;
}

function visibleCountries(bounds: LatLngBounds): string[] {
  const mapCenter = bounds.getCenter();
  const entries = Object.entries(COUNTRY_CENTERS).filter(([, center]) =>
    bounds.contains([center.lat, center.lng]),
  );
  entries.sort(([, a], [, b]) => {
    const distance = (center: typeof a) => {
      const dLat = center.lat - mapCenter.lat;
      const dLng =
        (center.lng - mapCenter.lng) * Math.cos((mapCenter.lat * Math.PI) / 180);
      return dLat * dLat + dLng * dLng;
    };
    return distance(a) - distance(b);
  });

  const codes = entries.slice(0, MAX_COUNTRIES).map(([code]) => code);
  if (!codes.includes("LU") && entries.some(([code]) => code === "LU")) {
    codes[codes.length - 1] = "LU";
  }
  // Luxembourg stays pinned to the top; the rest follow the map centre outward.
  if (codes.includes("LU")) {
    codes.splice(codes.indexOf("LU"), 1);
    codes.unshift("LU");
  }

  return codes;
}

function radiusFor(count: number): number {
  if (count <= 0) return 7;
  const scale = Math.min(1, Math.log10(count + 1) / 4);
  return 8 + 20 * scale;
}

function gbifSearchUrl(code: string, group: FlyingGroup): string {
  const params = new URLSearchParams({ country: code });
  if (group.gbif.taxonKey) params.set("taxon_key", String(group.gbif.taxonKey));
  if (group.gbif.q) params.set("q", group.gbif.q);
  return `https://www.gbif.org/occurrence/search?${params.toString()}`;
}

function MapViewport({
  focus,
  onViewChange,
}: {
  focus: FocusTarget | null;
  onViewChange: (bounds: LatLngBounds, zoom: number) => void;
}) {
  const map = useMap();

  useEffect(() => {
    const report = () => onViewChange(map.getBounds(), map.getZoom());
    report();
    map.on("moveend", report);
    return () => {
      map.off("moveend", report);
    };
  }, [map, onViewChange]);

  useEffect(() => {
    if (!focus) return;
    map.flyTo([focus.lat, focus.lng], focus.zoom ?? map.getZoom(), {
      duration: 0.9,
    });
  }, [focus, map]);

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);
    const timer = window.setTimeout(() => map.invalidateSize(), 240);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [map]);

  return null;
}

function CountryPopup({
  code,
  group,
  entry,
  onRetry,
}: {
  code: string;
  group: FlyingGroup;
  entry?: CountrySpeciesEntry;
  onRetry: () => void;
}) {
  return (
    <div className="w-[200px]">
      <p className="text-[0.52rem] font-bold uppercase tracking-[0.15em] text-mist">
        {group.name}
      </p>
      <p className="mt-1 font-display text-2xl leading-none text-ink">{countryLabel(code)}</p>

      {entry?.status === "ready" ? (
        <>
          <p className="mt-3 text-sm font-semibold leading-snug text-ink-soft">
            <strong className="font-display text-xl text-ink">{formatNumber(entry.species)}</strong>{" "}
            species recorded
          </p>
          <a
            href={gbifSearchUrl(code, group)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[0.62rem] font-bold text-brand-700 hover:text-brand-900"
          >
            Open on GBIF <ArrowUpRight className="h-3 w-3" />
          </a>
        </>
      ) : entry?.status === "error" ? (
        <>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            The species count for this country could not be loaded.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[0.62rem] font-bold text-white"
          >
            <RefreshCw className="h-3 w-3" /> Try again
          </button>
        </>
      ) : (
        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
          <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand-600" />
          Counting species…
        </p>
      )}

      <Link
        to={`/species/${group.id}`}
        className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[0.6rem] font-bold text-ink-soft transition hover:text-ink"
      >
        Read the field notes <ArrowUpRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

function CountryBubble({
  code,
  group,
  entry,
  showLabel,
  onRetry,
}: {
  code: string;
  group: FlyingGroup;
  entry?: CountrySpeciesEntry;
  showLabel: boolean;
  onRetry: () => void;
}) {
  const center = COUNTRY_CENTERS[code];
  if (!center) return null;

  const ready = entry?.status === "ready";
  const count = entry?.species ?? 0;
  const empty = ready && count === 0;
  const radius = ready ? radiusFor(count) : 7;
  const intensity = Math.min(1, Math.log10(count + 1) / 4);

  return (
    <CircleMarker
      center={[center.lat, center.lng]}
      radius={radius}
      pathOptions={{
        color: ready && !empty ? group.color : "#94a3b8",
        weight: ready ? 1.6 : 1.1,
        opacity: ready ? 0.92 : 0.6,
        fillColor: empty ? "#cbd5e1" : group.color,
        fillOpacity: !ready ? 0.06 : empty ? 0.88 : 0.16 + 0.5 * intensity,
        dashArray: ready ? undefined : "3 5",
      }}
    >
      <Tooltip direction="top" offset={[0, -5]} opacity={1}>
        <span className="block text-[0.62rem] font-bold text-ink">{countryLabel(code)}</span>
        <span className="mt-0.5 block text-[0.56rem] font-semibold text-ink-soft">
          {entry?.status === "error"
            ? "Count failed — open for retry"
            : ready
              ? empty
                ? "No species recorded"
                : `${formatNumber(count)} species recorded`
              : "Counting species…"}
        </span>
      </Tooltip>

      <Popup>
        <CountryPopup code={code} group={group} entry={entry} onRetry={onRetry} />
      </Popup>

      {showLabel && ready && !empty && radius >= 12 && (
        <Tooltip permanent direction="center" className="map-code-label">
          <span>{code}</span>
          <span className="map-code-count">{compactNumber(count)}</span>
        </Tooltip>
      )}
    </CircleMarker>
  );
}

export function MapPage() {
  const [selectedId, setSelectedId] = useState("aves");
  const group = groupById(selectedId) ?? FLYING_GROUPS[0];
  const flightGroups = FLYING_GROUPS.filter((flyingGroup) => flyingGroup.flightType === "Flight");
  const glidingGroups = FLYING_GROUPS.filter((flyingGroup) => flyingGroup.flightType === "Glide");
  const [visible, setVisible] = useState<string[]>([]);
  const [zoom, setZoom] = useState(START_ZOOM);
  const [focus, setFocus] = useState<FocusTarget | null>(null);
  const focusSequence = useRef(0);
  const { entries, ready, retry } = useCountrySpecies(group, visible);

  const handleViewChange = useCallback((bounds: LatLngBounds, nextZoom: number) => {
    const next = visibleCountries(bounds);
    setVisible((current) =>
      current.join("|") === next.join("|") ? current : next,
    );
    setZoom(nextZoom);
  }, []);

  const focusLuxembourg = useCallback(() => {
    focusSequence.current += 1;
    setFocus({
      lat: LUXEMBOURG.lat,
      lng: LUXEMBOURG.lng,
      zoom: START_ZOOM,
      id: focusSequence.current,
    });
  }, []);

  const loadingCount = visible.filter(
    (code) => (entries[code]?.status ?? "loading") === "loading",
  ).length;

  return (
    <div className="container-page py-5 sm:py-6">
      <section aria-label="Flying group selection">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-brand-700" />
            <h1 className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-ink">
              Choose a group
            </h1>
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Fly", groups: flightGroups },
              { title: "Glide", groups: glidingGroups },
            ].map((column) => (
              <div key={column.title}>
                <p className="mb-2 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-mist">
                  {column.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {column.groups.map((flyingGroup) => {
                    const active = flyingGroup.id === group.id;
                    const extinct = flyingGroup.status === "Extinct";
                    return (
                      <button
                        key={flyingGroup.id}
                        type="button"
                        onClick={() => setSelectedId(flyingGroup.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.68rem] font-bold transition ${
                          active
                            ? "border-transparent text-white"
                            : extinct
                              ? "border-slate-300 bg-slate-100 text-slate-600 hover:border-slate-400 hover:bg-slate-200 hover:text-ink"
                              : "border-line bg-white text-ink-soft hover:border-brand-300 hover:bg-brand-50 hover:text-ink"
                        }`}
                        style={active ? { backgroundColor: flyingGroup.color } : undefined}
                      >
                        <GroupGlyph icon={flyingGroup.icon} className="h-3.5 w-3.5" />
                        {flyingGroup.shortName}
                        {extinct && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[0.52rem] font-bold uppercase tracking-[0.08em] ${
                              active ? "bg-white/20 text-white" : "bg-slate-200 text-slate-500"
                            }`}
                          >
                            Fossil
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-4" aria-label="Species richness map">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-2">
          <div className="relative h-[calc(100vh-13rem)] min-h-[460px] max-h-[820px] overflow-hidden rounded-xl">
            <MapContainer
              center={[LUXEMBOURG.lat, LUXEMBOURG.lng]}
              zoom={START_ZOOM}
              scrollWheelZoom
              zoomControl={false}
              className="map-shell h-full w-full"
              attributionControl
            >
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
                attribution="Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ"
                maxZoom={16}
              />

              {visible.map((code) => (
                <CountryBubble
                  key={`${group.id}-${code}`}
                  code={code}
                  group={group}
                  entry={entries[code]}
                  showLabel={zoom >= 5}
                  onRetry={() => retry(code)}
                />
              ))}

              <ZoomControl position="bottomright" />
              <MapViewport focus={focus} onViewChange={handleViewChange} />
            </MapContainer>

            <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] flex items-start justify-between gap-2 p-3">
              {loadingCount > 0 ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand-600" />
                  <span className="text-[0.58rem] font-bold text-ink-soft">
                    Counting species · {ready}/{visible.length}
                  </span>
                </div>
              ) : (
                <span />
              )}
            </div>

            <div className="pointer-events-none absolute bottom-3 left-3 z-[500] hidden sm:block">
              <div className="inline-flex items-center gap-3 rounded-full border border-line bg-white px-3 py-1.5">
                {[
                  { size: 6, label: "10" },
                  { size: 10, label: "500" },
                  { size: 14, label: "5k+" },
                ].map(({ size, label }) => (
                  <span key={label} className="inline-flex items-center gap-1">
                    <span
                      className="inline-block rounded-full border"
                      style={{
                        width: size,
                        height: size,
                        borderColor: group.color,
                        backgroundColor: `${group.color}55`,
                      }}
                    />
                    <span className="text-[0.52rem] font-bold text-ink-soft">{label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
