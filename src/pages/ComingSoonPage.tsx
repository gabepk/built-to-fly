import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type ComingSoonProps = {
  title: string;
  description: string;
};

export function ComingSoonPage({ title, description }: ComingSoonProps) {
  return (
    <div className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="surface relative overflow-hidden p-8 sm:p-12">
          <div className="relative">
            <h1 className="mt-8 max-w-xl font-display text-5xl leading-[0.98] text-ink sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
