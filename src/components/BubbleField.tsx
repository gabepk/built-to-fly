import { useEffect, useMemo, useRef, useState } from "react";
import { GroupGlyph } from "./GroupGlyph";
import { formatNumber } from "../lib/gbif";
import type { FlyingGroup } from "../data/flyingGroups";

export type BubbleDatum = {
  group: FlyingGroup;
  speciesCount: number;
  totalRecords: number;
};

type BubbleFieldProps = {
  items: BubbleDatum[];
  activeId: string | null;
  onActivate: (id: string) => void;
  countryName: string;
};

type Placed = {
  item: BubbleDatum;
  x: number;
  y: number;
  radius: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function layoutBubbles(items: BubbleDatum[], width: number, height: number): Placed[] {
  if (items.length === 0 || width === 0 || height === 0) return [];

  const mobile = width < 640;
  const maxCount = Math.max(...items.map((item) => item.speciesCount), 1);
  const maxRadius = mobile ? clamp(width * 0.22, 54, 92) : clamp(width * 0.155, 70, 148);
  const minRadius = mobile ? 30 : 36;
  const sorted = [...items].sort((a, b) => b.speciesCount - a.speciesCount);

  const placed: Placed[] = [];
  const centerX = width / 2;
  const centerY = height / 2;
  const gap = mobile ? 7 : 12;

  sorted.forEach((item, index) => {
    const ratio = Math.sqrt(item.speciesCount / maxCount);
    const radius = minRadius + (maxRadius - minRadius) * ratio;

    if (index === 0) {
      placed.push({ item, x: centerX, y: centerY, radius });
      return;
    }

    let spot: { x: number; y: number } | null = null;
    const wobble = index * 0.7;

    for (let step = 0; step < 4200; step += 1) {
      const angle = step * 0.36 + wobble;
      const distance = 5 + step * 2.1;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance * (mobile ? 0.82 : 0.7);

      if (
        x - radius < 8 ||
        x + radius > width - 8 ||
        y - radius < 8 ||
        y + radius > height - 8
      ) {
        continue;
      }

      const fits = placed.every((other) => {
        const distanceToOther = Math.hypot(other.x - x, other.y - y);
        return distanceToOther > other.radius + radius + gap;
      });

      if (fits) {
        spot = { x, y };
        break;
      }
    }

    if (!spot) {
      const angle = (index / sorted.length) * Math.PI * 2;
      const distance = Math.min(width, height) * 0.32;
      spot = {
        x: clamp(centerX + Math.cos(angle) * distance, radius + 8, width - radius - 8),
        y: clamp(centerY + Math.sin(angle) * distance * 0.7, radius + 8, height - radius - 8),
      };
    }

    placed.push({ item, x: spot.x, y: spot.y, radius });
  });

  return placed;
}

export function BubbleField({ items, activeId, onActivate, countryName }: BubbleFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const update = () => {
      const rect = node.getBoundingClientRect();
      setDimensions({ width: rect.width, height: rect.height });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const placed = useMemo(
    () => layoutBubbles(items, dimensions.width, dimensions.height),
    [items, dimensions.width, dimensions.height],
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[470px] w-full overflow-hidden rounded-2xl border border-line bg-brand-50 sm:h-[570px] lg:h-[630px]"
    >
      {placed.map(({ item, x, y, radius }, index) => {
        const { group, speciesCount } = item;
        const size = radius * 2;
        const isActive = activeId === group.id;
        const large = radius >= 60;
        const medium = radius >= 43;
        const countLabel = formatNumber(speciesCount);
        const countSize = large ? radius * 0.46 : medium ? radius * 0.5 : radius * 0.55;

        return (
          <button
            key={group.id}
            type="button"
            className="bubble-drift absolute z-10 block cursor-pointer rounded-full focus-visible:z-30"
            style={{
              left: x - radius,
              top: y - radius,
              width: size,
              height: size,
              animationDelay: `${-index * 1.4}s`,
              animationDuration: `${8 + (index % 4)}s`,
            }}
            aria-label={`${group.name}: ${countLabel} species recorded in ${countryName}`}
            aria-pressed={isActive}
            onClick={() => onActivate(group.id)}
          >
            <span
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border-2 text-center"
              style={{
                backgroundColor: isActive ? group.softColor : "#ffffff",
                borderColor: group.color,
                borderStyle: group.flightType === "Glide" ? "dashed" : "solid",
                color: "#0a2233",
                boxShadow: isActive ? `0 0 0 3px ${group.color}33` : undefined,
              }}
            >
              <span
                className="relative flex items-center justify-center"
                style={{ color: group.color }}
              >
                <GroupGlyph icon={group.icon} className={large ? "h-7 w-7" : medium ? "h-5 w-5" : "h-4 w-4"} />
              </span>
              <span
                className="relative mt-1 font-display leading-none tracking-[-0.03em] text-ink"
                style={{ fontSize: countSize }}
              >
                {countLabel}
              </span>
              {large && (
                <>
                  <span className="relative mt-1.5 max-w-[82%] text-[0.72rem] font-extrabold leading-tight text-ink-soft">
                    {group.shortName}
                  </span>
                  <span
                    className="relative mt-1 rounded-full px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.12em]"
                    style={{
                      backgroundColor: group.flightType === "Glide" ? "#f1f5f9" : group.softColor,
                      color: group.flightType === "Glide" ? "#475569" : group.color,
                    }}
                  >
                  </span>
                </>
              )}
              {!large && medium && (
                <>
                  <span className="relative mt-1 max-w-[85%] text-[0.58rem] font-extrabold leading-[1.05] text-ink-soft">
                    {group.shortName}
                  </span>
                  <span
                    className="relative mt-0.5 text-[0.48rem] font-bold uppercase tracking-[0.1em]"
                    style={{ color: group.flightType === "Glide" ? "#64748b" : group.color }}
                  >
                  </span>
                </>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
