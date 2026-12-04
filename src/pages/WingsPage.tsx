import { useEffect, useMemo, useState, type CSSProperties } from "react";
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

type CloudLayer = "back" | "front";

type CloudConfig = {
  className: string;
  speed: number;
  opacity: number;
  layer: CloudLayer;
};

const HERO_CLOUDS: CloudConfig[] = [
  {
    className: "left-[-10%] top-[40%] w-[clamp(260px,38vw,520px)]",
    speed: 0.45,
    opacity: 0.95,
    layer: "back",
  },
  {
    className: "right-[-8%] top-[52%] w-[clamp(240px,34vw,480px)]",
    speed: 0.3,
    opacity: 0.9,
    layer: "back",
  },
  {
    className: "left-[14%] top-[70%] w-[clamp(200px,28vw,380px)]",
    speed: 0.65,
    opacity: 0.72,
    layer: "front",
  },
  {
    className: "right-[6%] top-[60%] w-[clamp(170px,24vw,320px)]",
    speed: 0.55,
    opacity: 0.62,
    layer: "front",
  },
];

function CloudShape({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 120" fill="none" aria-hidden="true" className={className} style={style}>
      <ellipse cx="58" cy="74" rx="30" ry="22" fill="white" />
      <ellipse cx="88" cy="60" rx="34" ry="28" fill="white" />
      <ellipse cx="124" cy="64" rx="32" ry="26" fill="white" />
      <ellipse cx="154" cy="76" rx="26" ry="20" fill="white" />
      <rect x="28" y="72" width="152" height="30" rx="15" fill="white" />
    </svg>
  );
}

function HeroClouds({ scrollY, layer }: { scrollY: number; layer: CloudLayer }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${
        layer === "front" ? "z-20" : "z-0"
      }`}
      aria-hidden="true"
    >
      {HERO_CLOUDS.filter((cloud) => cloud.layer === layer).map((cloud, index) => (
        <CloudShape
          key={`${layer}-${index}`}
          className={`absolute ${cloud.className}`}
          style={{
            opacity: cloud.opacity,
            transform: `translate3d(0, ${-scrollY * cloud.speed}px, 0)`,
            filter: "drop-shadow(0 18px 36px rgba(120, 175, 215, 0.35))",
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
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

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrollY(window.scrollY));
    };

    const update = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      if (media.matches) {
        setScrollY(0);
        return;
      }
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    update();
    media.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", update);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div>
      <section className="relative overflow-x-clip overflow-y-visible bg-gradient-to-b from-brand-100/70 via-brand-50/40 to-cloud">
        <HeroClouds scrollY={scrollY} layer="back" />
        <div className="container-page relative z-10 grid gap-10 py-16 pb-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20 lg:pb-32">
          <div className="animate-rise">
            <h1 className="mt-5 font-display text-[clamp(3.2rem,6.6vw,5.8rem)] leading-[0.9] tracking-[-0.02em] text-ink">
              Wings and more
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Learn about the different types of mechanism that animals developed during their evolution.
            </p>
          </div>
        </div>
        <HeroClouds scrollY={scrollY} layer="front" />
      </section>

      <section className="container-page py-14 sm:py-16" aria-labelledby="specimens-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="specimens-heading" className="font-display text-3xl text-ink sm:text-4xl">
              Browse by structure
            </h2>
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
