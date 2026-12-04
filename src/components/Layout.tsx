import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CountryPicker } from "./CountryPicker";
import { ScrollToTop } from "./ScrollToTop";

const NAV_ITEMS = [
  { to: "/map", label: "Species Map" },
  { to: "/wings", label: "Wing Types" },
  { to: "/quiz", label: "Quiz !" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Logo compact />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-brand-50 text-brand-800"
                    : "text-ink-soft hover:bg-cloud hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-cloud lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-x-0 top-[4.5rem] z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white px-5 pb-10 pt-5 lg:hidden">
          <div className="md:hidden">
            <p className="eyebrow mb-2">Country</p>
            <CountryPicker size="lg" align="left" />
          </div>
          <nav className="mt-7 flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-bold transition-colors ${
                    isActive
                      ? "border-brand-200 bg-brand-50 text-brand-800"
                      : "border-line bg-white text-ink hover:border-brand-200 hover:bg-cloud"
                  }`
                }
              >
                <span>
                  <span className="mr-3 text-xs font-bold text-mist">0{index + 1}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-5 w-5 text-mist" />
              </NavLink>
            ))}
          </nav>
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-ink-soft">
            A living atlas of the animals that took to the air — powered by open biodiversity
            records from GBIF.
          </p>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink text-white">
      <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="https://www.gbif.org"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-brand-200 transition-colors hover:text-white"
          >
            GBIF data source <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <p className="text-white/70">
            Inspired by{" "}
            <a
              href="https://www.youtube.com/watch?v=7xrMBxpZccU"
              target="_blank"
              rel="noreferrer"
              className="italic text-white/90 underline decoration-white/30 underline-offset-2 hover:text-white"
            >
              When life learned to fly
            </a>{" "}
            , Pirulla
          </p>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
