import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Bird,
  Feather,
  Info,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Sparkles,
  Wind,
} from "lucide-react";
import { GroupGlyph } from "../components/GroupGlyph";
import { useCountry } from "../context/CountryContext";
import { groupById } from "../data/flyingGroups";
import { useGroupPhotos } from "../hooks/useGroupPhotos";
import {
  fetchSpecies,
  formatNumber,
  type SpeciesPhoto,
  type SpeciesResult,
} from "../lib/gbif";

function InfoBlock({
  number,
  title,
  icon,
  color,
  soft,
  children,
}: {
  number: string;
  title: string;
  icon: ReactNode;
  color: string;
  soft: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-xl"
          style={{ backgroundColor: soft, color }}
        >
          {icon}
        </span>
        <div>
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-mist">
            Field note {number}
          </p>
          <h2 className="font-display text-2xl leading-tight text-ink">{title}</h2>
        </div>
      </div>
      <div className="mt-4 text-sm leading-[1.8] text-ink-soft">{children}</div>
    </section>
  );
}

function PhotoCard({ photo, groupName }: { photo: SpeciesPhoto; groupName: string }) {
  const [failed, setFailed] = useState(false);
  const licenseLabel = photo.license
    ? (() => {
        const cleaned = photo.license.replace(/\/$/, "");
        const parts = cleaned.split("/");
        const type = parts[parts.length - 2] ?? "";
        const version = parts[parts.length - 1] ?? "";
        if (type === "publicdomain") return "Public domain";
        if (type === "by-nc") return `CC BY-NC ${version}`;
        if (type === "by") return `CC BY ${version}`;
        if (type === "by-sa") return `CC BY-SA ${version}`;
        if (type === "by-nc-sa") return `CC BY-NC-SA ${version}`;
        return "Open licence";
      })()
    : null;

  return (
    <figure className="group overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-brand-50 px-6 text-center">
            <Bird className="h-9 w-9 text-brand-400" />
            <p className="text-xs font-semibold italic text-ink-soft">{photo.scientificName}</p>
            <p className="text-[0.65rem] text-mist">Image unavailable in this browser</p>
          </div>
        ) : (
          <img
            src={photo.identifier}
            alt={`${photo.scientificName} — ${groupName}`}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
        {licenseLabel && (
          <span className="absolute left-3 top-3 rounded-full border border-line bg-ink px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-white">
            {licenseLabel}
          </span>
        )}
      </div>
      <figcaption className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold italic text-ink">{photo.scientificName}</p>
          <p className="mt-1 truncate text-[0.68rem] text-mist">
            {photo.creator ? `Photo: ${photo.creator}` : "GBIF occurrence record"}
            {photo.publisher ? ` · ${photo.publisher}` : ""}
          </p>
        </div>
        {photo.pageUrl && (
          <a
            href={photo.pageUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-brand-700 transition hover:text-brand-900"
          >
            Source <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

function GallerySkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-line bg-white"
        >
          <div
            className="aspect-[4/3] animate-pulse bg-brand-50"
            style={{ animationDelay: `${index * 0.15}s` }}
          />
          <div className="space-y-2 p-4">
            <div className="h-3 w-2/3 animate-pulse rounded bg-brand-50" />
            <div className="h-2.5 w-1/2 animate-pulse rounded bg-brand-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SpeciesDetailPage() {
  const { id } = useParams();
  const group = groupById(id ?? "");
  const { country } = useCountry();
  const [counts, setCounts] = useState<SpeciesResult | null>(null);
  const [countLoading, setCountLoading] = useState(true);
  const [countError, setCountError] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const { photos, loading, initialLoading, hasMore, error, loadMore, retry } =
    useGroupPhotos(country.code, group ?? null);

  useEffect(() => {
    setCounts(null);
    setCountLoading(true);
    setCountError(false);
    if (!group) return;

    const controller = new AbortController();
    fetchSpecies(country.code, group.gbif, controller.signal)
      .then((result) => {
        setCounts(result);
        setCountLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setCountError(true);
          setCountLoading(false);
        }
      });

    return () => controller.abort();
  }, [country.code, group]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "450px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadMore]);

  if (!group) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700">
          <Bird className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-4xl text-ink">This group has flown away.</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
          We could not find that flying group. Head back to the species index and pick another
          bubble.
        </p>
        <Link to="/species" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" /> Back to the index
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section
        className="relative border-b border-line"
        style={{ backgroundColor: group.softColor }}
      >
        <div className="container-page relative py-10 sm:py-14">
          <Link
            to="/species"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Species index
          </Link>

          <div className="mt-7 grid gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div className="animate-rise">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border bg-white px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em]"
                  style={{ borderColor: group.color, color: group.color }}
                >
                  {group.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  <Wind className="h-3 w-3" /> {group.flightType}
                </span>
                {group.status === "Extinct" && (
                  <span className="rounded-full bg-ink px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white">
                    Extinct
                  </span>
                )}
              </div>

              <h1 className="mt-4 max-w-3xl font-display text-[clamp(3rem,6.8vw,5.8rem)] leading-[0.9] tracking-[-0.02em] text-ink">
                {group.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-10 sm:py-14">
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <article className="space-y-5">
            <InfoBlock
              number="01"
              title="The group"
              icon={<Info className="h-5 w-5" />}
              color={group.color}
              soft={group.softColor}
            >
              {group.description}
            </InfoBlock>
            <InfoBlock
              number="02"
              title="How it flies"
              icon={<Wind className="h-5 w-5" />}
              color={group.color}
              soft={group.softColor}
            >
              {group.propulsion}
            </InfoBlock>
            <InfoBlock
              number="03"
              title="The wings"
              icon={<Feather className="h-5 w-5" />}
              color={group.color}
              soft={group.softColor}
            >
              <p>{group.wings}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.wingAnatomyNotes.split(",").map((note) => (
                  <span
                    key={note}
                    className="rounded-full border px-3 py-1 text-[0.65rem] font-bold"
                    style={{
                      borderColor: `${group.color}33`,
                      backgroundColor: group.softColor,
                      color: group.color,
                    }}
                  >
                    {note.trim()}
                  </span>
                ))}
              </div>
            </InfoBlock>
            <InfoBlock
              number="04"
              title="Where it came from"
              icon={<Sparkles className="h-5 w-5" />}
              color={group.color}
              soft={group.softColor}
            >
              {group.origin}
            </InfoBlock>
          </article>

          <aside className="space-y-4 lg:sticky">
            <div className="soft-card p-6">
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-[0.56rem] font-bold uppercase tracking-[0.16em] text-mist">
                    Taxonomy
                  </dt>
                  <dd className="mt-1 text-sm font-semibold leading-relaxed text-ink">
                    {group.taxonomy}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-[0.56rem] font-bold uppercase tracking-[0.16em] text-mist">
                      Flight
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-ink">{group.flightType}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.56rem] font-bold uppercase tracking-[0.16em] text-mist">
                      Status
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-ink">{group.status}</dd>
                  </div>
                </div>
                <div>
                  <dt className="text-[0.56rem] font-bold uppercase tracking-[0.16em] text-mist">
                    Examples
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {group.examples.map((example) => (
                      <span
                        key={example}
                        className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.65rem] font-semibold text-brand-800"
                      >
                        {example}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex flex-wrap  justify-between gap-8 border-t border-line pt-10">
          <div>
            <p className="eyebrow">Gallery</p>
            <div className="mt-2 grid grid-cols-2 gap-25">
              <h2 className="mt-2 font-display text-4xl leading-none text-ink sm:text-5xl">
                Seen in {country.name}
              </h2>
              <div className="mt-2 grid grid-cols-4">
                  <div>
                    <p className="font-display text-4xl leading-none text-ink">
                      {countLoading ? "—" : counts ? formatNumber(counts.species.length) : "0"}
                    </p>
                    <p className="mt-1 text-[0.56rem] font-bold uppercase tracking-[0.12em] text-mist">
                      species
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-4xl leading-none text-ink">
                      {countLoading ? "—" : counts ? formatNumber(counts.totalRecords) : "0"}
                    </p>
                    <p className="mt-1 text-[0.56rem] font-bold uppercase tracking-[0.12em] text-mist">
                      records
                    </p>
                  </div>
                </div>
                {countError && (
                  <p className="mt-3 text-[0.65rem] font-semibold text-amber-700">
                    Counts unavailable right now.
                  </p>
                )}
            </div>
          </div>
          <span className="rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
            {initialLoading ? "Loading photographs" : ``}
          </span>
        </div>

        <div className="mt-7">
          {initialLoading ? (
            <GallerySkeleton />
          ) : photos.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {photos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} groupName={group.name} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white px-6 py-14 text-center">
              <span
                className="grid h-14 w-14 place-items-center rounded-full"
                style={{ backgroundColor: group.softColor, color: group.color }}
              >
                <Bird className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-3xl text-ink">No photographs yet.</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                GBIF has no still-image records for this group in {country.name}. Try another
                country in the header, or explore a group with more records.
              </p>
              <Link to="/species" className="btn-secondary mt-6">
                <ArrowLeft className="h-4 w-4" /> Back to the index
              </Link>
            </div>
          )}
        </div>

        {error && photos.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-800">
            <span>We could not fetch more photographs.</span>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-1.5 font-bold hover:text-amber-950"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Retry
            </button>
          </div>
        )}

        {error && photos.length === 0 && !initialLoading && (
          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-ink-soft">The gallery could not be reached.</p>
            <button type="button" onClick={retry} className="btn-secondary">
              <RefreshCw className="h-4 w-4" /> Try again
            </button>
          </div>
        )}

        {loading && !initialLoading && (
          <div className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-mist">
            <LoaderCircle className="h-4 w-4 animate-spin" /> Loading more photographs…
          </div>
        )}

        <div ref={sentinelRef} className="h-8" aria-hidden />

        {!initialLoading && hasMore && photos.length > 0 && !loading && (
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={loadMore} className="btn-secondary">
              Load more photographs <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {!initialLoading && !hasMore && photos.length > 0 && (
          <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.14em] text-mist">
            End of the available photographs
          </p>
        )}
      </section>
    </div>
  );
}
