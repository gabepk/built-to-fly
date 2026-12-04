import type { ReactNode } from "react";
import { Bird, Bug, Fish, Squirrel } from "lucide-react";
import type { FlyingGroup } from "../data/flyingGroups";

type GlyphProps = {
  icon: FlyingGroup["icon"];
  className?: string;
};

const customPaths: Partial<Record<FlyingGroup["icon"], ReactNode>> = {
  butterfly: (
    <>
      <path d="M12 7.5V18" />
      <path d="M12 9.5C9.5 4.8 3.5 4.5 3.5 9.2c0 3.9 4.3 5.7 8.5 3.6" />
      <path d="M12 9.5c2.5-4.7 8.5-5 8.5-.3 0 3.9-4.3 5.7-8.5 3.6" />
      <path d="M12 14.5c-1.8-1-3.8 0-3.8 1.8 0 1.9 2 2.9 3.8 1.1" />
      <path d="M12 14.5c1.8-1 3.8 0 3.8 1.8 0 1.9-2 2.9-3.8 1.1" />
      <path d="M10.4 6.8 8.6 4M13.6 6.8 15.4 4" />
    </>
  ),
  bee: (
    <>
      <path d="M10.4 7.2 8.8 4.8M13.6 7.2l1.6-2.4" />
      <ellipse cx="12" cy="12.8" rx="4" ry="5.1" />
      <path d="M8.5 10.6h7M8.1 13.2h7.8M8.8 15.8h6.4" />
      <path d="M9.1 8.8C7 7.3 4.7 7.1 4.1 8.8c-.6 1.7 1 3.2 3.4 3.4" />
      <path d="M14.9 8.8C17 7.3 19.3 7.1 19.9 8.8c.6 1.7-1 3.2-3.4 3.4" />
      <path d="M12 17.9v1.8" />
    </>
  ),
  dragonfly: (
    <>
      <ellipse cx="12" cy="5.1" rx="1.5" ry="1.2" />
      <path d="M12 6.3v11.7" />
      <path d="M10.9 4.2 9.4 2.9M13.1 4.2l1.5-1.3" />
      <path d="M12 9C9.7 7.2 6.2 6.2 3.8 6.8c2.1.8 4.4 2 6.2 3.5" />
      <path d="M12 9c2.3-1.8 5.8-2.8 8.2-2.2-2.1.8-4.4 2-6.2 3.5" />
      <path d="M12 12.2c-2.5.1-6 1-8.4 2.6 2.4-.1 5-.5 7.1-1.3" />
      <path d="M12 12.2c2.5.1 6 1 8.4 2.6-2.4-.1-5-.5-7.1-1.3" />
      <path d="M10.8 18.2 12 20l1.2-1.8" />
    </>
  ),
  bat: (
    <>
      <path d="M12 9.2c.7-1.3 1.9-2.2 3.4-2.5l-1 2.2c1.3-.5 2.8-.4 4 .3-1.2.3-2.2 1-2.9 2l1.7-.3c-1.4 1.8-3.4 3-5.2 3.5.5-1 .7-2 .6-3.1-.4 1.2-1 2.3-1.6 3.3-.6-1-1.2-2.1-1.6-3.3-.1 1.1.1 2.1.6 3.1-1.8-.5-3.8-1.7-5.2-3.5l1.7.3c-.7-1-1.7-1.7-2.9-2 1.2-.7 2.7-.8 4-.3l-1-2.2C9.1 7 10.3 7.9 11 9.2" />
      <path d="M12 9.2V13" />
    </>
  ),
  frog: (
    <>
      <ellipse cx="12" cy="14.4" rx="5.4" ry="3.8" />
      <circle cx="8.5" cy="8.8" r="2.1" />
      <circle cx="15.5" cy="8.8" r="2.1" />
      <path d="M8.5 8.8h.01M15.5 8.8h.01" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7.1 17.2 3.4 20l3.9.5M16.9 17.2 20.6 20l-3.9.5M9.6 18.1 8.6 21M14.4 18.1l1 2.9" />
    </>
  ),
  spider: (
    <>
      <circle cx="12" cy="12.7" r="2.6" />
      <circle cx="12" cy="7.8" r="1.5" />
      <path d="M9.6 11.4 5.1 8.3M9.1 13.1 4 12.6M9.7 14.6 5.4 17.9M10.4 16 7.7 20.5M14.4 11.4l4.5-3.1M14.9 13.1l5.1-.5M14.3 14.6l4.3 3.3M13.6 16l2.7 4.5" />
    </>
  ),
  squid: (
    <>
      <path d="M12 2.8c2.8 0 3.9 2 3.9 5v4.7l3-1.9-2.1 4c-1 1.9-2.8 2.9-4.8 2.9s-3.8-1-4.8-2.9l-2.1-4 3 1.9V7.8c0-3 1.1-5 3.9-5Z" />
      <path d="M8.2 17.8c-1 1-1.8 2-1.8 3.2M10.2 18.8c-.8 1-1.1 1.9-1.1 2.7M13.8 18.8c.8 1 1.1 1.9 1.1 2.7M15.8 17.8c1 1 1.8 2 1.8 3.2" />
    </>
  ),
  pterosaur: (
    <>
      <path d="M2 10.5c4.2-2.3 7.8-1.2 10 2.6 2.2-3.8 5.8-4.9 10-2.6-3.1.1-5.2 1.6-6.3 4.6L12 13.5l-3.7 1.6c-1.1-3-3.2-4.5-6.3-4.6Z" />
      <path d="M12 13.5v5.8M9.7 20.6 12 19.3l2.3 1.3" />
    </>
  ),
  lizard: (
    <>
      <path d="M5.4 8.5c2.5-1.1 5-.7 6.6 1.7 1.6-2.4 4.1-2.8 6.6-1.7-2.3.6-3.7 2-4.1 4.5l2.9 3.2-3.4-.2L12 19l-2-3-3.4.2 2.9-3.2c-.4-2.5-1.8-3.9-4.1-4.5Z" />
      <path d="M12 10.2v8.8" />
    </>
  ),
};

export function GroupGlyph({ icon, className = "h-5 w-5" }: GlyphProps) {
  if (icon === "bird") return <Bird className={className} strokeWidth={1.7} />;
  if (icon === "bug") return <Bug className={className} strokeWidth={1.7} />;
  if (icon === "fish") return <Fish className={className} strokeWidth={1.7} />;
  if (icon === "squirrel") return <Squirrel className={className} strokeWidth={1.7} />;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {customPaths[icon]}
    </svg>
  );
}
