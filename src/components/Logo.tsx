import { Link } from "react-router-dom";

type LogoProps = {
  compact?: boolean;
  inverted?: boolean;
};

export function Logo({ compact = false, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5"
      aria-label="Built to Fly — home"
    >
      <span className="leading-none">
        <span>
          Explore Species
        </span>
      </span>
    </Link>
  );
}
