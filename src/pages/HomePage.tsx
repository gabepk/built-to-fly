import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Feather,
  HelpCircle,
  Map,
} from "lucide-react";
import { CountryPicker } from "../components/CountryPicker";
import { WingDiagram } from "../components/WingDiagram";
import { useCountry } from "../context/CountryContext";

type PathCard = {
  index: string;
  title: string;
  description: string;
  to: string;
  label: string;
  icon: ReactNode;
  accent: string;
  soft: string;
};

const PATH_CARDS: PathCard[] = [
  {
    index: "01",
    title: "Species index",
    description:
      "Bubbles sized by the species recorded in your country. Hover to meet a group, click to dive into its world.",
    to: "/species",
    label: "Open the index",
    icon: <Compass className="h-6 w-6" />,
    accent: "#1372b8",
    soft: "#eaf6ff",
  },
  {
    index: "02",
    title: "Wing atlas",
    description:
      "Feather, membrane, scale and silk: how evolution solved the same problem over and over, in wildly different materials.",
    to: "/wings",
    label: "Study the wings",
    icon: <Feather className="h-6 w-6" />,
    accent: "#7c3aed",
    soft: "#ede9fe",
  },
  {
    index: "03",
    title: "Map room",
    description:
      "Every georeferenced record, plotted. Switch groups on and off to see who shares the air above your country.",
    to: "/map",
    label: "Open the map",
    icon: <Map className="h-6 w-6" />,
    accent: "#0d9488",
    soft: "#ccfbf1",
  },
  {
    index: "04",
    title: "Field quiz",
    description:
      "Five questions, two photographs each. Match the adaptation to its owner and see how well you know the sky.",
    to: "/quiz",
    label: "Take the quiz",
    icon: <HelpCircle className="h-6 w-6" />,
    accent: "#b45309",
    soft: "#fef3c7",
  },
];


function HeroSky() {
  return (
    <div className="mx-auto w-full max-w-[460px] animate-rise animation-delay-300">
      <div className="surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="eyebrow">Plate 01</span>
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-mist">
            Feather
          </span>
        </div>
        <div className="bg-brand-50 p-5 sm:p-7">
          <WingDiagram
            type="feather"
            color="#0284c7"
            soft="#d2ecff"
            className="h-auto w-full"
          />
        </div>
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="font-display text-2xl leading-tight text-ink">
              A wing built from feathers
            </p>
            <p className="mt-1 text-xs font-semibold text-ink-soft">
              Feather · membrane · scale · silk
            </p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
            <Feather className="h-5 w-5" />
          </span>
        </div>
      </div>
    </div>
  );
}

function PathCard({ card }: { card: PathCard }) {
  return (
    <Link
      to={card.to}
      className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand-300 sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="grid h-11 w-11 place-items-center rounded-xl"
          style={{ backgroundColor: card.soft, color: card.accent }}
        >
          {card.icon}
        </span>
        <span className="text-xs font-bold tracking-[0.16em] text-mist">{card.index}</span>
      </div>

      <h3 className="mt-5 font-display text-3xl text-ink">{card.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{card.description}</p>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <span
          className="text-xs font-bold uppercase tracking-[0.14em]"
          style={{ color: card.accent }}
        >
          {card.label}
        </span>
        <span
          className="grid h-8 w-8 place-items-center rounded-full border transition-colors group-hover:bg-brand-50"
          style={{ borderColor: `${card.accent}40`, color: card.accent }}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { country } = useCountry();

  return (
    <>
      <section className="">
        <div className="container-page relative grid gap-14 pb-20 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-16">
          <div className="animate-rise">

            <h1 className="mt-5 font-display text-[clamp(3.6rem,8.5vw,6.9rem)] leading-[0.9] tracking-[-0.02em] text-ink">
              Built <span className="italic text-brand-700"> to fly.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Explore the animals that conquered the air,
              <br />
              and the wings they built to get there.
            </p>

            <div className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
              <div className="w-full sm:max-w-[17rem]">
                <CountryPicker size="lg" align="left" />
              </div>
              <div className="flex gap-3">
                <Link to="/species" className="btn-primary h-full flex-1 px-5 sm:flex-none">
                  Explore species
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20" aria-labelledby="paths-heading">
        <div className="container-page">
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {PATH_CARDS.map((card) => (
              <PathCard key={card.to} card={card} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
