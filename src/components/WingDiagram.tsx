import { useId } from "react";
import type { WingType } from "../data/wingTypes";

type WingDiagramProps = {
  type: WingType["diagram"];
  color: string;
  soft: string;
  className?: string;
};

const ink = "#12384f";

const line = {
  fill: "none",
  stroke: ink,
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function WingDiagram({ type, color, soft, className = "" }: WingDiagramProps) {
  const uid = useId().replace(/:/g, "");
  const grad = `wing-grad-${uid}`;
  const pattern = `wing-veins-${uid}`;
  const scales = `wing-scales-${uid}`;

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label={`${type} wing anatomy illustration`}
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="45%" stopColor={soft} />
          <stop offset="100%" stopColor={color} stopOpacity="0.75" />
        </linearGradient>
        <pattern id={pattern} width="14" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M0 14C4 10 6 6 14 0M-2 4C2 2 4 0 8-2M6 16C9 13 11 11 16 8"
            fill="none"
            stroke={ink}
            strokeOpacity="0.24"
            strokeWidth="0.8"
          />
        </pattern>
        <pattern id={scales} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" fill={ink} fillOpacity="0.18" />
          <circle cx="6.5" cy="6.5" r="1.25" fill={ink} fillOpacity="0.12" />
        </pattern>
      </defs>

      {type === "feather" && (
        <g>
          <path
            d="M62 212C102 168 148 116 214 82c46-24 96-26 136 2-48 6-86 28-118 62-36 38-78 64-138 76Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeOpacity="0.2"
          />
          <g stroke={ink} strokeWidth="1.4" strokeLinecap="round">
            {Array.from({ length: 7 }, (_, index) => {
              const t = index / 6;
              const baseX = 208 + t * 38;
              const baseY = 132 - t * 22;
              const tipX = 348 - t * 26;
              const tipY = 58 + t * 20;
              return (
                <g key={index}>
                  <path
                    d={`M${baseX} ${baseY}Q${(baseX + tipX) / 2 + 12} ${(baseY + tipY) / 2 - 24} ${tipX} ${tipY}Q${tipX - 20} ${tipY + 14} ${baseX + 5} ${baseY + 13}Z`}
                    fill={index % 2 === 0 ? soft : "#ffffff"}
                    fillOpacity="0.7"
                  />
                  <path d={`M${baseX + 4} ${baseY + 6}L${tipX - 6} ${tipY + 2}`} strokeWidth="0.9" />
                </g>
              );
            })}
            {Array.from({ length: 6 }, (_, index) => {
              const t = index / 5;
              const baseX = 124 + t * 76;
              const baseY = 190 - t * 42;
              const tipX = 166 + t * 88;
              const tipY = 232 - t * 18;
              return (
                <path
                  key={`secondary-${index}`}
                  d={`M${baseX} ${baseY}Q${(baseX + tipX) / 2 - 8} ${(baseY + tipY) / 2 + 18} ${tipX} ${tipY}Q${tipX - 18} ${tipY + 4} ${baseX + 3} ${baseY + 9}Z`}
                  fill={index % 2 === 0 ? soft : "#ffffff"}
                  fillOpacity="0.6"
                  stroke={ink}
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* arm skeleton */}
          <g {...line} strokeWidth="2" strokeOpacity="0.55">
            <path d="M72 214c26-22 49-37 78-54" />
            <path d="M150 160c22-14 41-22 62-27" />
            <path d="M212 133c17-9 30-14 44-17" />
          </g>
          <g fill={color}>
            <circle cx="72" cy="214" r="3.6" />
            <circle cx="150" cy="160" r="3.6" />
            <circle cx="212" cy="133" r="3.6" />
          </g>

          {/* feather inset */}
          <g transform="translate(38 236) rotate(-18)">
            <path
              d="M0 0C18-15 39-26 62-30c-4 16-13 31-27 43C25 21 12 25 0 0Z"
              fill="#ffffff"
              fillOpacity="0.8"
              stroke={ink}
              strokeWidth="1.4"
            />
            <path d="M0 0 37 11" {...line} strokeWidth="1.8" />
            <g stroke={ink} strokeOpacity="0.4" strokeWidth="0.8">
              <path d="M13 0 22-17M19 2 30-19M25 5 39-17M31 8 48-12" />
              <path d="M13 0 6 8M20 2 12 11M27 5 19 14M34 8 27 17" />
            </g>
          </g>
        </g>
      )}

      {type === "handwing" && (
        <g>
          <path
            d="M74 170c18-42 56-70 104-82 58-14 128-20 200-18-48 28-77 65-100 108-18 34-40 55-80 56-50 1-95-20-124-64Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeOpacity="0.2"
          />
          <path
            d="M178 88c26 32 44 65 58 104M178 88c38 17 71 29 114 30M178 88c18 36 29 72 38 113M178 88c-5 37-17 73-30 108"
            {...line}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <g {...line} strokeWidth="2.2" strokeOpacity="0.7">
            <path d="M78 172c25-30 57-55 96-72" />
            <path d="M174 100c0-8 3-15 9-22" />
            <path d="M174 100c20 5 40 7 60 8" />
            <path d="M174 100c13 21 25 40 37 58" />
            <path d="M174 100c2 25 1 49-4 72" />
            <path d="M174 100c-10 26-21 50-34 72" />
            <path d="M78 172c-4 23 3 43 23 58" />
          </g>
          <g fill={color}>
            <circle cx="78" cy="172" r="3.8" />
            <circle cx="174" cy="100" r="4" />
            <circle cx="294" cy="88" r="3" />
            <circle cx="234" cy="129" r="2.6" />
            <circle cx="211" cy="158" r="2.6" />
            <circle cx="170" cy="172" r="2.6" />
          </g>
          <path d="M182 84c8-12 17-18 29-21 0 9-5 16-14 21" fill="#ffffff" stroke={ink} strokeWidth="1.5" />
          <path d="M96 202c14 13 32 20 52 22" {...line} strokeOpacity="0.4" />
        </g>
      )}

      {type === "pterosaur" && (
        <g>
          <path
            d="M64 168c28-32 63-50 98-58 36-9 78-32 122-48l74-23c-30 36-48 76-57 120-8 40-31 63-72 72-54 12-111-8-165-63Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeOpacity="0.2"
          />
          <path
            d="M162 110c30 22 60 39 93 51M162 110c42 4 83 1 123-10M162 110c22 33 39 66 51 100M162 110c0 41-10 81-31 118"
            {...line}
            strokeOpacity="0.25"
            strokeWidth="0.9"
          />
          <g {...line} strokeWidth="2.2" strokeOpacity="0.7">
            <path d="M66 168c22-15 49-31 82-43" />
            <path d="M148 125c5-6 10-11 14-15" />
            <path d="M162 110c20-8 40-15 60-21l70-24" />
            <path d="M162 110c14-12 26-21 40-27" />
          </g>
          <path d="M162 110c11-8 22-14 34-19" {...line} strokeWidth="1.2" strokeOpacity="0.8" />
          <g fill={color}>
            <circle cx="66" cy="168" r="3.8" />
            <circle cx="148" cy="125" r="3.6" />
            <circle cx="162" cy="110" r="4" />
          </g>
          <path d="M64 168c-7 20-2 39 14 55" {...line} strokeWidth="1.4" strokeOpacity="0.5" />
          <g fill={ink} fillOpacity="0.2">
            <circle cx="296" cy="78" r="2.2" />
            <circle cx="318" cy="91" r="1.6" />
            <circle cx="272" cy="100" r="1.8" />
          </g>
        </g>
      )}

      {type === "veined" && (
        <g>
          <g transform="rotate(-18 132 118)">
            <ellipse cx="132" cy="118" rx="88" ry="20" fill={color} fillOpacity="0.16" stroke={ink} strokeWidth="1.7" />
            <ellipse cx="132" cy="118" rx="88" ry="20" fill={`url(#${pattern})`} stroke="none" />
            <path d="M48 121c50-9 110-11 166-3" {...line} strokeWidth="1.4" strokeOpacity="0.55" />
          </g>
          <g transform="translate(400 0) scale(-1 1) rotate(-18 132 118)">
            <ellipse cx="132" cy="118" rx="88" ry="20" fill={color} fillOpacity="0.16" stroke={ink} strokeWidth="1.7" />
            <ellipse cx="132" cy="118" rx="88" ry="20" fill={`url(#${pattern})`} stroke="none" />
            <path d="M48 121c50-9 110-11 166-3" {...line} strokeWidth="1.4" strokeOpacity="0.55" />
          </g>
          <g transform="rotate(-8 128 170)">
            <ellipse cx="128" cy="170" rx="96" ry="22" fill={soft} fillOpacity="0.8" stroke={ink} strokeWidth="1.7" />
            <ellipse cx="128" cy="170" rx="96" ry="22" fill={`url(#${pattern})`} stroke="none" />
            <path d="M38 174c56-11 120-13 180-4" {...line} strokeWidth="1.4" strokeOpacity="0.55" />
          </g>
          <g transform="translate(400 0) scale(-1 1) rotate(-8 128 170)">
            <ellipse cx="128" cy="170" rx="96" ry="22" fill={soft} fillOpacity="0.8" stroke={ink} strokeWidth="1.7" />
            <ellipse cx="128" cy="170" rx="96" ry="22" fill={`url(#${pattern})`} stroke="none" />
            <path d="M38 174c56-11 120-13 180-4" {...line} strokeWidth="1.4" strokeOpacity="0.55" />
          </g>

          {/* body */}
          <circle cx="200" cy="70" r="16" fill={soft} stroke={ink} strokeWidth="1.8" />
          <path d="M200 86v92" {...line} strokeWidth="4" strokeOpacity="0.75" />
          <path d="M200 178c-6 26-6 54 0 86" {...line} strokeWidth="3" strokeOpacity="0.7" />
          <path d="M188 178c-4 34-4 59 2 84M212 178c4 34 4 59-2 84" {...line} strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="194" cy="68" r="4" fill={ink} />
          <circle cx="206" cy="68" r="4" fill={ink} />
          <g fill={color} fillOpacity="0.8">
            <circle cx="200" cy="150" r="3" />
            <circle cx="200" cy="178" r="3" />
          </g>
        </g>
      )}

      {type === "scale" && (
        <g>
          <g>
            <path
              d="M198 158c-30-54-74-88-118-80-33 6-36 42-8 68 25 23 68 32 126 26Z"
              fill={`url(#${grad})`}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path
              d="M198 158c-30-54-74-88-118-80-33 6-36 42-8 68 25 23 68 32 126 26Z"
              fill={`url(#${scales})`}
              stroke="none"
            />
            <path
              d="M200 174c-25 28-55 52-83 61-27 9-42-8-29-29 12-19 56-33 112-39Z"
              fill={soft}
              fillOpacity="0.9"
              stroke={ink}
              strokeWidth="1.8"
            />
            <path
              d="M200 174c-25 28-55 52-83 61-27 9-42-8-29-29 12-19 56-33 112-39Z"
              fill={`url(#${scales})`}
              stroke="none"
            />
            <path d="M190 145c-34-23-64-37-92-35M196 163c-33 4-67 14-91 32M191 153c-18 0-38 1-58 5" {...line} strokeWidth="1.3" strokeOpacity="0.45" />
            <circle cx="102" cy="126" r="13" fill="#ffffff" fillOpacity="0.55" stroke={ink} strokeWidth="1.4" />
            <circle cx="102" cy="126" r="6" fill={color} fillOpacity="0.75" stroke={ink} strokeWidth="1.2" />
          </g>
          <g transform="translate(400 0) scale(-1 1)">
            <path
              d="M198 158c-30-54-74-88-118-80-33 6-36 42-8 68 25 23 68 32 126 26Z"
              fill={`url(#${grad})`}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path
              d="M198 158c-30-54-74-88-118-80-33 6-36 42-8 68 25 23 68 32 126 26Z"
              fill={`url(#${scales})`}
              stroke="none"
            />
            <path
              d="M200 174c-25 28-55 52-83 61-27 9-42-8-29-29 12-19 56-33 112-39Z"
              fill={soft}
              fillOpacity="0.9"
              stroke={ink}
              strokeWidth="1.8"
            />
            <path
              d="M200 174c-25 28-55 52-83 61-27 9-42-8-29-29 12-19 56-33 112-39Z"
              fill={`url(#${scales})`}
              stroke="none"
            />
            <path d="M190 145c-34-23-64-37-92-35M196 163c-33 4-67 14-91 32M191 153c-18 0-38 1-58 5" {...line} strokeWidth="1.3" strokeOpacity="0.45" />
            <circle cx="102" cy="126" r="13" fill="#ffffff" fillOpacity="0.55" stroke={ink} strokeWidth="1.4" />
            <circle cx="102" cy="126" r="6" fill={color} fillOpacity="0.75" stroke={ink} strokeWidth="1.2" />
          </g>

          <path d="M200 138v134" {...line} strokeWidth="5" strokeOpacity="0.8" />
          <circle cx="200" cy="132" r="8" fill={soft} stroke={ink} strokeWidth="1.8" />
          <path d="M197 126c-8-18-22-31-40-38M203 126c8-18 22-31 40-38" {...line} strokeWidth="1.4" />
          <circle cx="157" cy="88" r="2.6" fill={ink} />
          <circle cx="243" cy="88" r="2.6" fill={ink} />
          <circle cx="200" cy="146" r="2.4" fill={color} />
          <path d="M196 238c-4 14-4 24 0 32M204 238c4 14 4 24 0 32" {...line} strokeWidth="1.2" strokeOpacity="0.5" />
        </g>
      )}

      {type === "elytra" && (
        <g>
          {/* closed left elytron */}
          <g>
            <path
              d="M190 142c-28-9-58-3-67 23-9 26 6 73 18 94 9 15 30 13 38-4 10-21 12-76 11-113Z"
              fill={soft}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path d="M157 154c-9 30-8 70 6 97M144 167c-4 30 0 60 12 82M170 150c-7 37-5 79 5 105" {...line} strokeWidth="1.1" strokeOpacity="0.35" />
            <circle cx="154" cy="235" r="3" fill={color} />
          </g>

          {/* open right elytron */}
          <g>
            <path
              d="M210 143c24-13 52-14 71 4 16 15 8 43-15 59-22 15-48 26-61 39-8 8-16 2-13-11 7-30 12-67 18-91Z"
              fill={soft}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path d="M215 150c20 3 43 10 58 22M218 170c18 5 36 13 50 25M221 192c15 6 27 15 37 27" {...line} strokeWidth="1.1" strokeOpacity="0.35" />
          </g>

          {/* flight wing */}
          <path
            d="M214 160c38-17 89-22 127-7-23 24-48 43-76 57-27 14-48 18-62 12-12-6-10-32 11-62Z"
            fill={color}
            fillOpacity="0.18"
            stroke={ink}
            strokeWidth="1.6"
          />
          <g {...line} strokeWidth="1.2" strokeOpacity="0.55">
            <path d="M214 160c36 1 73 8 108 24M218 168c30 7 58 18 84 32M224 152c26 14 50 29 70 48M236 143c19 17 36 35 49 55" />
          </g>

          {/* body / head */}
          <path d="M200 140c-3-16 1-29 0-42" {...line} strokeWidth="4" strokeOpacity="0.75" />
          <circle cx="200" cy="92" r="13" fill={soft} stroke={ink} strokeWidth="1.8" />
          <path d="M191 82c-10-12-18-19-28-23M209 82c10-12 18-19 28-23" {...line} strokeWidth="1.4" />
          <path d="M190 130c8-6 13-6 20 0" {...line} strokeWidth="1.2" strokeOpacity="0.5" />
          <g fill={color}>
            <circle cx="200" cy="140" r="3" />
            <circle cx="200" cy="92" r="2.5" />
          </g>
          <path d="M326 108c14-2 24 2 30 10" {...line} strokeWidth="1.2" strokeOpacity="0.5" />
        </g>
      )}

      {type === "haltere" && (
        <g>
          <g transform="rotate(-24 128 120)">
            <ellipse cx="128" cy="120" rx="84" ry="18" fill={color} fillOpacity="0.16" stroke={ink} strokeWidth="1.7" />
            <path d="M48 123c46-8 102-10 160-3M72 112c38-3 78-2 116 3M92 133c30 3 62 4 94 2" {...line} strokeWidth="1" strokeOpacity="0.4" />
          </g>
          <g transform="translate(400 0) scale(-1 1) rotate(-24 128 120)">
            <ellipse cx="128" cy="120" rx="84" ry="18" fill={color} fillOpacity="0.16" stroke={ink} strokeWidth="1.7" />
            <path d="M48 123c46-8 102-10 160-3M72 112c38-3 78-2 116 3M92 133c30 3 62 4 94 2" {...line} strokeWidth="1" strokeOpacity="0.4" />
          </g>

          {/* body */}
          <circle cx="200" cy="116" r="21" fill={soft} stroke={ink} strokeWidth="1.8" />
          <ellipse cx="200" cy="184" rx="18" ry="53" fill={soft} fillOpacity="0.85" stroke={ink} strokeWidth="1.8" />
          <path d="M191 134c-7 18-8 43-5 70M209 134c7 18 8 43 5 70" {...line} strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="192" cy="110" r="6" fill={color} fillOpacity="0.75" />
          <circle cx="208" cy="110" r="6" fill={color} fillOpacity="0.75" />

          {/* halteres */}
          <g {...line} strokeWidth="2">
            <path d="M180 148c-14 7-24 16-31 28" />
            <path d="M220 148c14 7 24 16 31 28" />
          </g>
          <circle cx="146" cy="178" r="7" fill={color} stroke={ink} strokeWidth="1.4" />
          <circle cx="254" cy="178" r="7" fill={color} stroke={ink} strokeWidth="1.4" />
          <g {...line} strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="4 5">
            <path d="M126 166c-8 10-11 22-9 34" />
            <path d="M274 166c8 10 11 22 9 34" />
          </g>
          <g {...line} strokeWidth="1.1" strokeOpacity="0.35">
            <path d="M186 224 166 262M194 230l-8 36M206 230l8 36M214 224l20 38" />
          </g>
        </g>
      )}

      {type === "patagium" && (
        <g>
          <path
            d="M110 162c22-24 56-33 92-32 27 1 52 6 74 18 12 7 18 18 18 31 0 23-22 36-47 39-35 4-72-2-108-5-21-2-38-12-44-27-4-11 2-19 15-24Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeWidth="1.8"
          />
          <path
            d="M150 190c-7 26-7 47 0 64M250 190c9 24 11 44 7 61M176 196c-5 22-5 40 0 56M230 196c5 22 5 40 0 54"
            {...line}
            strokeWidth="1.3"
            strokeOpacity="0.5"
          />
          <path d="M110 162c-8-11-10-23-6-36" {...line} strokeWidth="1.6" />
          <path d="M292 189c15-1 28 5 39 18-13 2-24-1-34-8" fill={soft} stroke={ink} strokeWidth="1.5" />
          <circle cx="285" cy="164" r="22" fill={soft} stroke={ink} strokeWidth="1.8" />
          <path d="M270 148c-9-8-18-9-27-3 5 8 12 12 22 11" fill={soft} stroke={ink} strokeWidth="1.5" />
          <circle cx="294" cy="160" r="3" fill={ink} />
          <path d="M300 170c8 2 14 5 18 10" {...line} strokeWidth="1.3" />
          <path d="M120 157c-20-5-42 2-55 17-8 10-9 22-3 33 10-5 17-11 22-19 8-12 20-18 36-19Z" fill={soft} stroke={ink} strokeWidth="1.6" />
          <path d="M210 138c9-10 11-21 6-33M150 172c18-11 39-16 62-16 22 0 43 5 62 15" {...line} strokeWidth="1.2" strokeOpacity="0.45" />
          <g fill={color}>
            <circle cx="110" cy="162" r="3" />
            <circle cx="292" cy="189" r="3" />
            <circle cx="285" cy="164" r="2.4" />
          </g>
          <g {...line} strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="4 6">
            <path d="M58 120c-13 9-20 20-21 33M326 118c14 9 21 20 22 33" />
          </g>
        </g>
      )}

      {type === "rib" && (
        <g>
          <g>
            <path
              d="M194 112c-38-17-83-23-122-8 7 26 21 49 42 67 22 19 49 31 80 33Z"
              fill={`url(#${grad})`}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path d="M194 112c-30-14-61-21-94-19M194 126c-30-11-61-13-91-7M194 141c-29-7-57-7-84 1M194 157c-25-3-50-1-72 6M194 176c-20 0-39 4-56 12M194 195c-14 2-27 7-38 14" {...line} strokeWidth="1.4" strokeOpacity="0.65" />
          </g>
          <g transform="translate(400 0) scale(-1 1)">
            <path
              d="M194 112c-38-17-83-23-122-8 7 26 21 49 42 67 22 19 49 31 80 33Z"
              fill={`url(#${grad})`}
              stroke={ink}
              strokeWidth="1.8"
            />
            <path d="M194 112c-30-14-61-21-94-19M194 126c-30-11-61-13-91-7M194 141c-29-7-57-7-84 1M194 157c-25-3-50-1-72 6M194 176c-20 0-39 4-56 12M194 195c-14 2-27 7-38 14" {...line} strokeWidth="1.4" strokeOpacity="0.65" />
          </g>
          <path d="M200 92c-1 42-1 87 0 132" {...line} strokeWidth="3.4" strokeOpacity="0.75" />
          <circle cx="200" cy="82" r="14" fill={soft} stroke={ink} strokeWidth="1.8" />
          <path d="M190 72c-8-8-15-11-23-11M210 72c8-8 15-11 23-11" {...line} strokeWidth="1.3" />
          <circle cx="195" cy="80" r="2.6" fill={ink} />
          <circle cx="205" cy="80" r="2.6" fill={ink} />
          <path d="M198 224c-10 15-18 27-28 36M202 224c10 17 16 30 22 40" {...line} strokeWidth="1.4" />
          <g fill={color}>
            <circle cx="200" cy="112" r="2.8" />
            <circle cx="200" cy="166" r="2.8" />
          </g>
        </g>
      )}

      {type === "webbed" && (
        <g>
          <ellipse cx="200" cy="164" rx="45" ry="54" fill={`url(#${grad})`} stroke={ink} strokeWidth="1.8" />
          <circle cx="183" cy="110" r="18" fill={soft} stroke={ink} strokeWidth="1.8" />
          <circle cx="217" cy="110" r="18" fill={soft} stroke={ink} strokeWidth="1.8" />
          <circle cx="183" cy="108" r="5" fill={ink} />
          <circle cx="217" cy="108" r="5" fill={ink} />
          <path d="M200 146c-9-8-16-8-23 0 8 5 15 5 23 0Z" {...line} strokeWidth="1.3" />
          <path d="M200 234c-2 18-1 33 3 45" {...line} strokeWidth="1.3" strokeOpacity="0.5" />

          {/* left limbs */}
          <g {...line} strokeWidth="2" strokeOpacity="0.7">
            <path d="M166 140c-21-19-42-34-61-44" />
            <path d="M105 96c-15-9-28-21-39-35" />
            <path d="M105 96c-9 10-15 21-18 33" />
            <path d="M105 96c5 12 7 24 6 36" />
          </g>
          <path d="M66 61c-13 17-16 36-9 57 13-10 23-22 30-36-5-9-12-16-21-21Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />
          <path d="M87 129c-19 15-33 31-42 49 16-5 30-12 42-22Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />

          {/* right limbs */}
          <g transform="translate(400 0) scale(-1 1)">
            <g {...line} strokeWidth="2" strokeOpacity="0.7">
              <path d="M166 140c-21-19-42-34-61-44" />
              <path d="M105 96c-15-9-28-21-39-35" />
              <path d="M105 96c-9 10-15 21-18 33" />
              <path d="M105 96c5 12 7 24 6 36" />
            </g>
            <path d="M66 61c-13 17-16 36-9 57 13-10 23-22 30-36-5-9-12-16-21-21Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />
            <path d="M87 129c-19 15-33 31-42 49 16-5 30-12 42-22Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />
          </g>

          {/* hind limbs */}
          <g {...line} strokeWidth="2.2" strokeOpacity="0.7">
            <path d="M175 210c-22 14-46 25-72 32" />
            <path d="M103 242c-18 5-34 8-48 8" />
            <path d="M103 242c-13 13-23 27-29 42" />
            <path d="M103 242c-4 15-5 30-3 44" />
          </g>
          <path d="M55 250c-9 16-11 32-6 49 10-9 18-20 23-32-4-7-10-13-17-17Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />
          <g transform="translate(400 0) scale(-1 1)">
            <g {...line} strokeWidth="2.2" strokeOpacity="0.7">
              <path d="M175 210c-22 14-46 25-72 32" />
              <path d="M103 242c-18 5-34 8-48 8" />
              <path d="M103 242c-13 13-23 27-29 42" />
              <path d="M103 242c-4 15-5 30-3 44" />
            </g>
            <path d="M55 250c-9 16-11 32-6 49 10-9 18-20 23-32-4-7-10-13-17-17Z" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.4" />
          </g>

          <g {...line} strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="4 6">
            <path d="M70 290c44 6 87 5 130-2M58 176c-13 4-23 11-29 21M342 176c13 4 23 11 29 21" />
          </g>
        </g>
      )}

      {type === "fin" && (
        <g>
          <path
            d="M84 176c26-38 68-52 120-48 54 4 103 4 145-14-12 27-34 46-64 58 22 12 37 27 45 46-40-12-82-16-126-12-54 5-95-4-120-30Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeWidth="1.8"
          />
          <path
            d="M170 150c40-26 88-40 142-42-28 21-53 41-74 62-23 23-51 31-82 23-35-9-53-31-54-58 20 12 43 17 68 15Z"
            fill={color}
            fillOpacity="0.2"
            stroke={ink}
            strokeWidth="1.6"
          />
          <g {...line} strokeWidth="1.2" strokeOpacity="0.55">
            <path d="M176 154c38-10 77-21 116-38M184 163c36-3 72-8 108-17M194 172c31 2 62 2 93-1M207 180c25 2 50 2 75 0" />
          </g>
          <path d="M84 176c-15-6-27-3-34 8 14 3 27 4 40 1M84 176c-13 10-21 22-24 36 14-7 25-17 33-30" {...line} strokeWidth="1.5" />
          <circle cx="92" cy="172" r="4" fill={ink} />
          <path d="M353 114c12-3 23-1 32 5-9 5-19 8-30 9" fill={soft} stroke={ink} strokeWidth="1.4" />
          <path d="M367 155c13 0 24 5 32 14-11 3-22 2-32-2" fill={soft} stroke={ink} strokeWidth="1.4" />
          <path d="M151 147c7-15 16-27 28-36 2 15-2 28-11 40" fill={soft} stroke={ink} strokeWidth="1.4" />
          <path d="M166 200c8 15 13 28 14 41-12-8-21-18-27-30" fill={soft} stroke={ink} strokeWidth="1.4" />
          <path d="M36 246c31-8 63-8 95 0s64 8 96 0 64-8 96 0" {...line} strokeWidth="1.3" strokeOpacity="0.4" />
          <g fill={color} fillOpacity="0.8">
            <circle cx="92" cy="172" r="2.2" />
            <circle cx="160" cy="152" r="2.6" />
            <circle cx="196" cy="124" r="2.6" />
          </g>
        </g>
      )}

      {type === "squid" && (
        <g>
          <path
            d="M127 168c8-24 31-38 61-42 45-6 95-5 146 2-22 14-37 31-47 50 10 22 22 41 37 58-46 7-91 8-136 3-32-3-54-19-60-46-1-9-1-17-1-25Z"
            fill={`url(#${grad})`}
            stroke={ink}
            strokeWidth="1.8"
          />
          <path d="M208 130c25-18 52-28 82-31-11 24-26 45-45 63-20 19-44 30-71 33" fill={color} fillOpacity="0.2" stroke={ink} strokeWidth="1.6" />
          <path d="M208 130c19-10 39-17 60-20M221 151c25-3 50-10 73-21M231 176c24 1 47-4 68-14M215 200c20 9 40 13 60 12" {...line} strokeWidth="1.1" strokeOpacity="0.5" />
          <path d="M127 168c-22-4-40 3-53 20 21 5 39 2 55-8" fill={soft} stroke={ink} strokeWidth="1.6" />
          <circle cx="120" cy="166" r="8" fill="#ffffff" fillOpacity="0.7" stroke={ink} strokeWidth="1.4" />
          <circle cx="120" cy="166" r="3" fill={ink} />
          <g {...line} strokeWidth="2" strokeOpacity="0.65">
            <path d="M118 190c-24 9-46 14-68 15" />
            <path d="M120 195c-21 15-39 27-55 38" />
            <path d="M124 200c-15 19-27 34-37 47" />
            <path d="M129 203c-9 19-16 36-21 51" />
            <path d="M134 204c-1 21-1 38 1 52" />
          </g>
          <path d="M112 190c-9-10-15-21-18-33" {...line} strokeWidth="1.4" />
          <g {...line} strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="4 5">
            <path d="M58 196c-12 5-21 12-26 21M64 218c-11 7-18 15-21 25M50 172c-13-1-24 2-32 10" />
          </g>
          <g fill={color} fillOpacity="0.8">
            <circle cx="145" cy="150" r="2.4" />
            <circle cx="188" cy="136" r="2.4" />
            <circle cx="262" cy="126" r="2.4" />
          </g>
        </g>
      )}

      {type === "silk" && (
        <g>
          <g {...line} strokeWidth="1.2" strokeOpacity="0.45">
            <path d="M168 0c10 58 18 101 26 145" />
            <path d="M182 0c7 54 12 97 17 139" />
            <path d="M154 0c12 60 23 105 36 151" />
            <path d="M200 0c-4 55-5 98-3 140" />
            <path d="M142 0c18 64 33 109 54 152" />
          </g>
          <g {...line} strokeWidth="1.2" strokeOpacity="0.28">
            <path d="M34 66c38-9 73-8 104 3M28 104c50-8 97-6 140 5M48 142c40-4 77 0 111 12M258 64c40-8 78-6 112 6M248 108c45-7 87-3 126 9M264 150c34-2 64 3 90 14" />
          </g>
          <ellipse cx="198" cy="190" rx="20" ry="24" fill={soft} stroke={ink} strokeWidth="1.8" />
          <circle cx="198" cy="163" r="10" fill={soft} stroke={ink} strokeWidth="1.8" />
          <g {...line} strokeWidth="2">
            <path d="M180 178c-19-12-35-15-48-9M181 188c-23-6-42-4-56 7M183 198c-20 0-38 6-53 17M187 208c-15 6-28 16-38 29" />
            <path d="M216 178c19-12 35-15 48-9M215 188c23-6 42-4 56 7M213 198c20 0 38 6 53 17M209 208c15 6 28 16 38 29" />
          </g>
          <g fill={color}>
            <circle cx="198" cy="190" r="2.8" />
            <circle cx="198" cy="163" r="2" />
          </g>
          <g fill={ink} fillOpacity="0.25">
            <circle cx="85" cy="72" r="2" />
            <circle cx="305" cy="84" r="1.7" />
            <circle cx="122" cy="232" r="1.6" />
            <circle cx="284" cy="222" r="2.1" />
          </g>
          <g {...line} strokeWidth="1" strokeOpacity="0.3">
            <path d="M198 214c-2 21-2 39 0 54M192 220c-10 14-17 27-21 40M204 220c10 14 17 27 21 40" />
          </g>
        </g>
      )}
    </svg>
  );
}
