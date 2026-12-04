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
    </>
  );
}
