import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type ComingSoonProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  next: string[];
};

export function ComingSoonPage({ eyebrow, title, description, icon, next }: ComingSoonProps) {
  return (
    <div className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="surface relative overflow-hidden p-8 sm:p-12">
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="eyebrow">{eyebrow}</p>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                {icon}
              </span>
            </div>
            <h1 className="mt-8 max-w-xl font-display text-5xl leading-[0.98] text-ink sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{description}</p>

            <div className="mt-9 rounded-xl border border-line bg-cloud p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist">
                In this room
              </p>
              <ul className="mt-3 space-y-2.5">
                {next.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/" className="btn-primary">
                <ArrowLeft className="h-4 w-4" /> Back to the sky
              </Link>
              <Link
                to="/species"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:gap-3"
              >
                Species index <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
