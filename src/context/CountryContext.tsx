import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { countryByCode, type CountryOption } from "../data/countries";

type CountryContextValue = {
  country: CountryOption;
  setCountryCode: (code: string) => void;
};

const CountryContext = createContext<CountryContextValue | null>(null);

const STORAGE_KEY = "built-to-fly.country";

function initialCountry(): CountryOption {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return countryByCode(stored);
  } catch {
    /* localStorage may be unavailable */
  }
  return countryByCode("LU");
}

export function CountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<CountryOption>(initialCountry);

  const setCountryCode = useCallback((code: string) => {
    const next = countryByCode(code);
    setCountry(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ country, setCountryCode }), [country, setCountryCode]);

  return <CountryContext.Provider value={value}>{children}</CountryContext.Provider>;
}

export function useCountry() {
  const context = useContext(CountryContext);
  if (!context) throw new Error("useCountry must be used inside CountryProvider");
  return context;
}
