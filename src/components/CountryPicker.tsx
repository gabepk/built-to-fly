import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, X } from "lucide-react";
import { COUNTRY_OPTIONS } from "../data/countries";
import { useCountry } from "../context/CountryContext";

type CountryPickerProps = {
  size?: "sm" | "lg";
  align?: "left" | "right";
  className?: string;
};

export function CountryPicker({ size = "sm", align = "right", className = "" }: CountryPickerProps) {
  const { country, setCountryCode } = useCountry();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dropdownStyle, setDropdownStyle] = useState<CSSProperties>({});

  const updatePosition = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const width = Math.min(352, window.innerWidth - 40); // 22rem = 352px
    const top = rect.bottom + 8;
    const style: CSSProperties = {
      position: "fixed",
      top,
      width,
      zIndex: 9999,
    };
    if (align === "right") {
      style.right = Math.max(20, window.innerWidth - rect.right);
    } else {
      style.left = Math.max(20, rect.left);
    }
    setDropdownStyle(style);
  }, [align]);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (wrapperRef.current?.contains(target)) return;
      if (dropdownRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onReposition = () => updatePosition();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
      window.clearTimeout(timer);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return COUNTRY_OPTIONS;
    return COUNTRY_OPTIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.code.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={
          size === "lg"
            ? "group flex w-full items-center gap-3.5 rounded-2xl border border-line bg-white px-4 py-3.5 text-left transition-colors hover:border-brand-300"
            : "group flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2 pr-3 text-sm transition-colors hover:border-brand-300 hover:bg-cloud"
        }
      >
        <span
          className={
            size === "lg"
              ? "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-lg"
              : "grid h-7 w-7 place-items-center rounded-full bg-brand-100 text-sm"
          }
          aria-hidden
        >
          {country.flag}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={
              size === "lg"
                ? "block truncate text-base font-bold text-ink"
                : "block max-w-[9.5rem] truncate text-[0.82rem] font-bold text-ink"
            }
          >
            {country.name}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-soft transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open &&
        createPortal(
          <div
            ref={dropdownRef}
            style={dropdownStyle}
            className="overflow-hidden rounded-2xl border border-line bg-white shadow-lg"
          >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-mist" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search countries…"
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-mist/80"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-mist transition hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <ul role="listbox" aria-label="Choose a country" className="max-h-72 overflow-y-auto p-1.5">
            {results.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-mist">No country matches “{query}”.</li>
            )}
            {results.map((item) => (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={item.code === country.code}
                  onClick={() => {
                    setCountryCode(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    item.code === country.code
                      ? "bg-brand-50 font-bold text-brand-800"
                      : "text-ink hover:bg-brand-50/70"
                  }`}
                >
                  <span className="text-base" aria-hidden>
                    {item.flag}
                  </span>
                  <span className="flex-1 truncate">{item.name}</span>
                  <span className="text-[0.65rem] font-bold tracking-[0.12em] text-mist">{item.code}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>,
          document.body,
        )}
    </div>
  );
}
