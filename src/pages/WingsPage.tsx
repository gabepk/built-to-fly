import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Feather,
  HelpCircle,
  Map,
  Sparkles,
  Wind,
} from "lucide-react";
import { GroupGlyph } from "../components/GroupGlyph";
import { WingDiagram } from "../components/WingDiagram";
import { FLYING_GROUPS, groupById } from "../data/flyingGroups";
import { WING_CATEGORIES, WING_TYPES, type WingType } from "../data/wingTypes";

function filterLabel(category: string) {
  return category === "All" ? "All wings" : category;
}

function HeroCase() {
  return (
    <div className="mx-auto w-full max-w-[480px]">
      <div className="surface overflow-hidden">
        <div className="relative aspect-[4/3] bg-brand-50 p-4">
          <WingDiagram type="feather" color="#0284c7" soft="#d2ecff" className="h-full w-full" />
          <span className="chip absolute left-3 top-3 bg-white">01 · Feather</span>
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand-700">
            The feathered arm
          </span>
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-mist">Bird</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="surface overflow-hidden">
          <div className="relative aspect-[4/3] bg-[#ede9fe] p-3">
            <WingDiagram type="handwing" color="#4f46e5" soft="#e0e7ff" className="h-full w-full" />
          </div>
          <p className="border-t border-line px-3 py-2 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
            Bat · membrane
          </p>
        </div>
        <div className="surface overflow-hidden">
          <div className="relative aspect-[4/3] bg-[#ede9fe] p-3">
            <WingDiagram type="scale" color="#7c3aed" soft="#ede9fe" className="h-full w-full" />
          </div>
          <p className="border-t border-line px-3 py-2 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
            Moth · scaled
          </p>
        </div>
      </div>
    </div>
  );
}

function WingCard({ wing, index }: { wing: WingType; index: number }) {
  const groups = wing.groupIds
    .map((id) => groupById(id))
    .filter((group): group is NonNullable<ReturnType<typeof groupById>> => Boolean(group));

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-brand-300"
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: wing.softColor }}
      >
        <WingDiagram
          type={wing.diagram}
          color={wing.color}
          soft={wing.softColor}
          className="absolute inset-0 h-full w-full p-4"
        />
        <div className="absolute left-3.5 top-3.5 rounded-full border border-line bg-white px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Wing {String(index + 1).padStart(2, "0")}
        </div>
        <div className="absolute right-3.5 top-3.5 rounded-full bg-ink px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-white">
          {wing.flight}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-ink"
            style={{ backgroundColor: wing.softColor }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: wing.color }}
            />
            {wing.category}
          </span>
          <span className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-mist">
            {wing.material}
          </span>
        </div>

        <h3 className="mt-3 font-display text-[1.65rem] leading-tight text-ink">{wing.name}</h3>
        <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-ink-soft">{wing.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {wing.anatomy.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.6rem] font-semibold text-ink-soft"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          {groups.map((group) => (
            <Link
              key={group.id}
              to={`/species/${group.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white py-1 pl-1 pr-2.5 text-[0.68rem] font-bold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full"
                style={{ backgroundColor: group.softColor, color: group.color }}
              >
                <GroupGlyph icon={group.icon} className="h-3 w-3" />
              </span>
              {group.shortName}
              <ArrowUpRight className="h-3 w-3 text-mist" />
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

export function WingsPage() {
  const [category, setCategory] = useState<(typeof WING_CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () =>
      category === "All" ? WING_TYPES : WING_TYPES.filter((wing) => wing.category === category),
    [category],
  );

  const flightGroups = FLYING_GROUPS.filter((group) => group.flightType === "Flight");
  const glidingGroups = FLYING_GROUPS.filter((group) => group.flightType === "Glide");

  return (
    <div>
      <section className="relative border-b border-line">
        <div className="container-page relative grid gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-16">
          <div className="animate-rise">
            <p className="eyebrow">Wing atlas</p>
            <h1 className="mt-5 font-display text-[clamp(3.2rem,6.6vw,5.8rem)] leading-[0.9] tracking-[-0.02em] text-ink">
              One problem.
              <br />
              Many <span className="italic text-brand-700">materials.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Feathers, skin, scales, chitin, fin rays and silk. Evolution has built an airfoil out
              of almost everything — and solved the same problem in wildly different ways.
            </p>
          </div>

          <HeroCase />
        </div>
      </section>

      <section className="container-page py-14 sm:py-16" aria-labelledby="specimens-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="specimens-heading" className="font-display text-3xl text-ink sm:text-4xl">
              Browse by material
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {WING_TYPES.length} wing types across {WING_CATEGORIES.length - 1} materials.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter wings by material">
          {WING_CATEGORIES.map((item) => {
            const count =
              item === "All"
                ? WING_TYPES.length
                : WING_TYPES.filter((wing) => wing.category === item).length;
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[0.7rem] font-bold transition-colors ${
                  active
                    ? "border-brand-700 bg-brand-700 text-white"
                    : "border-line bg-white text-ink-soft hover:border-brand-300 hover:bg-brand-50 hover:text-ink"
                }`}
              >
                {filterLabel(item)}
                <span className={`text-[0.58rem] ${active ? "text-white/70" : "text-mist"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <div key={category} className="mt-8 grid animate-rise gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((wing) => (
            <WingCard key={wing.id} wing={wing} index={WING_TYPES.indexOf(wing)} />
          ))}
        </div>
      </section>
    </div>
  );
}
