import type { SpeciesResult } from "../lib/gbif";

/**
 * A snapshot of the Luxembourg species counts from the project's GBIF harvest.
 * It lets the index paint immediately; live counts replace it group by group.
 */
function seed(count: number, totalRecords: number): SpeciesResult {
  return {
    totalRecords,
    species: Array.from({ length: count }, (_, index) => ({
      speciesKey: -(index + 1),
      count: 0,
    })),
  };
}

export const LUXEMBOURG_SEED: Record<string, SpeciesResult> = {
  araneae: seed(503, 16330),
  exocoetidae: seed(0, 0),
  agalychnis: seed(0, 0),
  draco: seed(0, 0),
  pteromyini: seed(0, 0),
  petaurus: seed(0, 0),
  odonata: seed(74, 16508),
  ephemeroptera: seed(51, 10298),
  blattodea: seed(10, 244),
  coleoptera: seed(3337, 102868),
  diptera: seed(1076, 32680),
  strepsiptera: seed(2, 150),
  lepidoptera: seed(2323, 426200),
  ommastrephidae: seed(0, 0),
  aves: seed(343, 1413744),
  archaeopteryx: seed(0, 0),
  pterosauria: seed(1, 2),
  chiroptera: seed(25, 22546),
};
