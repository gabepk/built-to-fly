import { countries, getEmojiFlag } from "countries-list";

export type CountryOption = {
  code: string;
  name: string;
  flag: string;
  continent: string;
};

export const COUNTRY_OPTIONS: CountryOption[] = Object.entries(countries)
  .map(([code, data]) => ({
    code,
    name: data.name,
    flag: getEmojiFlag(code as keyof typeof countries),
    continent: data.continent,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const countryByCode = (code: string) =>
  COUNTRY_OPTIONS.find((country) => country.code === code) ??
  COUNTRY_OPTIONS.find((country) => country.code === "LU")!;
