import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bird,
  Info,
  LoaderCircle,
  RefreshCw,
  Sparkles,
  Wind,
} from "lucide-react";
import { BubbleField, type BubbleDatum } from "../components/BubbleField";
import { CountryPicker } from "../components/CountryPicker";
import { GroupGlyph } from "../components/GroupGlyph";
import { useCountry } from "../context/CountryContext";
import { useSpeciesCounts } from "../hooks/useSpeciesCounts";
import { FLYING_GROUPS, type FlyingGroup } from "../data/flyingGroups";
import { formatNumber, type SpeciesResult } from "../lib/gbif";

function SpeciesPanel({
  group,
  result,
  countryName,
  onOpen,
}: {
  group: FlyingGroup;
  result?: SpeciesResult;
  countryName: string;
  onOpen?: () => void;
}) {
  return (
    <div className="relative overflow-hidden p-6 sm:p-7">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: group.color }}
      />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em]"
            style={{ backgroundColor: group.softColor, color: group.color }}
          >
            {group.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
            <Wind className="h-3 w-3" /> {group.flightType}
          </span>
          {group.status === "Extinct" && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white">
              Extinct
            </span>
          )}
        </div>

        <div className="mt-5 flex items-start gap-3">
          <span
            className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
            style={{ backgroundColor: group.softColor, color: group.color }}
          >
            <GroupGlyph icon={group.icon} className="h-7 w-7" />
          </span>
          <div>
            <h2 className="font-display text-4xl leading-none text-ink">{group.name}</h2>
          </div>
        </div>

        <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-ink-soft">{group.description}</p>

        <Link
          to={`/species/${group.id}`}
          onClick={onOpen}
          className="mt-6 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: group.color }}
        >
          Explore this group
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      <div className="flex gap-2">
        <div className="h-6 w-20 animate-pulse rounded-full bg-brand-100" />
        <div className="h-6 w-16 animate-pulse rounded-full bg-brand-50" />
      </div>
      <div className="mt-6 flex items-center gap-3">
        <div className="h-12 w-12 animate-pulse rounded-xl bg-brand-100" />
        <div className="space-y-2">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-brand-100" />
          <div className="h-3 w-32 animate-pulse rounded bg-brand-50" />
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className="h-3 w-full animate-pulse rounded bg-brand-50" />
        <div className="h-3 w-full animate-pulse rounded bg-brand-50" />
        <div className="h-3 w-3/4 animate-pulse rounded bg-brand-50" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="h-20 animate-pulse rounded-xl bg-brand-50" />
        <div className="h-20 animate-pulse rounded-xl bg-brand-50" />
      </div>
      <div className="mt-6 h-11 animate-pulse rounded-xl bg-brand-100" />
    </div>
  );
}

function FieldSkeleton() {
  return (
    <div className="relative h-[470px] w-full overflow-hidden rounded-2xl border border-line bg-brand-50 sm:h-[570px] lg:h-[630px]">
      {[
        { left: "38%", top: "34%", size: 190 },
        { left: "9%", top: "12%", size: 82 },
        { left: "68%", top: "15%", size: 100 },
        { left: "8%", top: "58%", size: 108 },
        { left: "72%", top: "61%", size: 86 },
        { left: "34%", top: "76%", size: 68 },
        { left: "58%", top: "42%", size: 62 },
      ].map((bubble, index) => (
        <div
          key={index}
          className="absolute animate-pulse rounded-full border border-brand-200 bg-brand-100"
          style={{
            left: bubble.left,
            top: bubble.top,
            width: bubble.size,
            height: bubble.size,
          }}
        />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-line bg-white text-brand-700">
          <LoaderCircle className="h-6 w-6 animate-spin" />
        </span>
        <p className="mt-4 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-bold text-ink-soft">
          Reading the sky…
        </p>
      </div>
    </div>
  );
}

export function SpeciesPage() {
  const { country } = useCountry();
  const { data, loading, failed, error, retry } = useSpeciesCounts(country.code);
  const [activeId, setActiveId] = useState<string | null>(null);

  const items = useMemo<BubbleDatum[]>(
    () =>
      FLYING_GROUPS.filter((group) => (data[group.id]?.species.length ?? 0) > 0)
        .map((group) => ({
          group,
          speciesCount: data[group.id].species.length,
          totalRecords: data[group.id].totalRecords,
        }))
        .sort((a, b) => b.speciesCount - a.speciesCount),
    [data],
  );

  const absent = useMemo(
    () =>
      FLYING_GROUPS.filter(
        (group) => data[group.id] && data[group.id].species.length === 0,
      ),
    [data],
  );

  const itemKey = items.map((item) => item.group.id).join("|");
  useEffect(() => {
    if (items.length === 0) {
      setActiveId(null);
      return;
    }
    if (!activeId || !items.some((item) => item.group.id === activeId)) {
      setActiveId(items[0].group.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemKey]);

  const totalSpecies = items.reduce((total, item) => total + item.speciesCount, 0);
  const totalRecords = items.reduce((total, item) => total + item.totalRecords, 0);
  const selectedItem = items.find((item) => item.group.id === activeId) ?? items[0];
  const selectedGroup = selectedItem?.group;
  const selectedResult = selectedGroup ? data[selectedGroup.id] : undefined;
  const initialLoading = loading && items.length === 0;

  return (
    <div>

      <section className="relative">
        <div className="container-page relative py-12 sm:py-12">
          <div className="font-display text-[clamp(2.2rem,6.4vw,3.4rem)] leading-[0.9] text-ink">
              <h1>
                There are{" "}
                <span className="italic text-brand-700">
                  {loading ? (
                    <span className="inline-flex items-center" aria-label="Counting species">
                      <LoaderCircle className="h-[0.75em] w-[0.75em] animate-spin" style={{ animation: "spin 1s linear infinite" }} />
                    </span>
                  ) : (
                    formatNumber(totalSpecies)
                  )}{" "}
                  unique species
                </span>{" "}
                sharing the sky in {country.name}
              </h1>
          </div>
        </div>
      </section>

      <section className="container-page py-8 sm:py-2">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full border-2 border-ink-soft bg-white" />
              Fly
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full border-2 border-dashed border-ink-soft bg-white" />
              Glide
            </span>
          </div>
          {(failed.length > 0 || error) && !loading && (
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 transition hover:bg-amber-100"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Some counts failed — retry
            </button>
          )}
        </div>
        

        {error && !loading && items.length === 0 ? (
          <div className="soft-card flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700">
              <Wind className="h-7 w-7" />
            </span>
            <h2 className="mt-5 font-display text-3xl text-ink">The sky is quiet right now.</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">{error}</p>
            <button type="button" onClick={retry} className="btn-primary mt-6">
              <RefreshCw className="h-4 w-4" /> Try again
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_0.9fr]">
            <div className="min-w-0">
              {initialLoading ? (
                <FieldSkeleton />
              ) : items.length === 0 ? (
                <div className="flex h-[470px] flex-col items-center justify-center rounded-2xl border border-line bg-white px-8 text-center sm:h-[570px] lg:h-[630px]">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Bird className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 font-display text-4xl text-ink">An empty sky.</h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                    GBIF has no species-level records for these flying groups in {country.name}.
                    Try another country, or browse the groups that are not recorded here.
                  </p>
                  <div className="mt-6 w-full max-w-xs">
                    <CountryPicker size="lg" align="left" />
                  </div>
                </div>
              ) : (
                <BubbleField
                  items={items}
                  activeId={activeId}
                  onActivate={setActiveId}
                  countryName={country.name}
                />
              )}
            </div>

            <aside className="lg:sticky">
              {initialLoading ? (
                <PanelSkeleton />
              ) : selectedGroup ? (
                <SpeciesPanel
                  group={selectedGroup}
                  result={selectedResult}
                  countryName={country.name}
                />
              ) : (
                <div className="soft-card p-7">
                  <p className="eyebrow">Nothing to show yet</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Pick a country with recorded flying animals, or open one of the absent groups
                    below to read its field notes.
                  </p>
                </div>
              )}

            </aside>
          </div>
        )}

        {!loading && absent.length > 0 && (
          <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="mt-2 font-display text-3xl text-ink">
                  No records of
                </h2>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {absent.map((group) => (
                <Link
                  key={group.id}
                  to={`/species/${group.id}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2 pr-3.5 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-ink"
                >
                  <span
                    className="grid h-6 w-6 place-items-center rounded-full"
                    style={{ backgroundColor: group.softColor, color: group.color }}
                  >
                    <GroupGlyph icon={group.icon} className="h-3.5 w-3.5" />
                  </span>
                  {group.name}
                  <ArrowUpRight className="h-3 w-3 text-mist transition group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex items-start gap-3 rounded-xl p-4 text-xs leading-relaxed text-mist">
          <div>
          <p>
            * Species counts come from the GBIF <code className="font-semibold">speciesKey</code>{" "}
            for each group, filtered to present occurrences in {country.name}.
          </p>
          <p>
            * The count number reflect recorded taxa, not a claim that every species has been observed flying.
          </p>
          <p>
            * A zero result means no GBIF occurrence record matched the filter, it does not prove the group is absent.
          </p>
          </div>
        </div>
      </section>
    </div>
  );
}
