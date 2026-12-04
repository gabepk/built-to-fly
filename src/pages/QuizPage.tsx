import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  ImageIcon,
  LoaderCircle,
  Play,
  RefreshCw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { GroupGlyph } from "../components/GroupGlyph";
import { useCountry } from "../context/CountryContext";
import { FLYING_GROUPS, type FlyingGroup } from "../data/flyingGroups";
import { QUIZ_CLUES } from "../data/quizClues";
import { fetchPhotoPage } from "../lib/gbif";

type QuizPhoto = {
  url: string;
  credit?: string;
  license?: string;
  pageUrl?: string;
};

type PoolEntry = {
  group: FlyingGroup;
  photos: QuizPhoto[];
};

type Option = {
  group: FlyingGroup;
  photos: QuizPhoto[];
};

type Round = {
  clue: string;
  options: [Option, Option];
  answerIndex: 0 | 1;
};

type Phase = "idle" | "loading" | "playing" | "results" | "error";

const ROUND_COUNT = 5;
const POOL_TARGET = 6;
const poolCache = new Map<string, PoolEntry[]>();

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function normalizeUrl(url: string) {
  return url.replace(/^http:\/\//i, "https://");
}

function licenseLabel(license?: string): string | null {
  if (!license) return null;
  const creativeCommons = license.match(
    /creativecommons\.org\/licenses\/([a-z-]+)\/(\d\.\d)/i,
  );
  if (creativeCommons) return `CC ${creativeCommons[1].toUpperCase()} ${creativeCommons[2]}`;
  if (/creativecommons\.org\/publicdomain\/zero/i.test(license)) return "CC0";
  if (/^https?:/i.test(license)) return "Licensed";
  return license;
}
function buildRounds(pool: PoolEntry[]): Round[] {
  const targets = shuffle(pool).slice(0, Math.min(ROUND_COUNT, pool.length));
  while (targets.length < ROUND_COUNT) {
    targets.push(pool[Math.floor(Math.random() * pool.length)]);
  }

  return targets.map((target, roundIndex) => {
    const decoys = pool.filter((entry) => entry.group.id !== target.group.id);
    const decoy = decoys[Math.floor(Math.random() * decoys.length)] ?? pool[0];
    const targetPhotos = shuffle(target.photos);
    const decoyPhotos = shuffle(decoy.photos);

    if (targetPhotos[0]?.url === decoyPhotos[0]?.url && decoyPhotos.length > 1) {
      decoyPhotos.push(decoyPhotos.shift()!);
    }

    const answerIndex = (Math.random() < 0.5 ? 0 : 1) as 0 | 1;
    const options: [Option, Option] =
      answerIndex === 0
        ? [
            { group: target.group, photos: targetPhotos },
            { group: decoy.group, photos: decoyPhotos },
          ]
        : [
            { group: decoy.group, photos: decoyPhotos },
            { group: target.group, photos: targetPhotos },
          ];

    return {
      clue:
        QUIZ_CLUES[target.group.id] ??
        `${target.group.wingAnatomyNotes}. ${target.group.wings}`,
      options,
      answerIndex,
    };
  });
}

function PhotoCard({
  option,
  letter,
  answered,
  isCorrect,
  isChosen,
  onSelect,
}: {
  option: Option;
  letter: string;
  answered: boolean;
  isCorrect: boolean;
  isChosen: boolean;
  onSelect: () => void;
}) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const photo = option.photos[photoIndex];
  const photoLicense = licenseLabel(photo?.license);

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={answered || (Boolean(photo) && !loaded && !broken)}
      aria-busy={Boolean(photo) && !loaded && !broken}
      aria-label={`Option ${letter}`}
      className={`group relative block w-full overflow-hidden rounded-xl border-2 text-left transition duration-300 ${
        answered
          ? isCorrect
            ? "border-emerald-400"
            : isChosen
              ? "border-rose-400"
              : "border-line opacity-55"
          : "border-line hover:border-brand-300"
      } ${!answered && photo && !loaded && !broken ? "cursor-wait" : ""}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
        {photo && !broken ? (
          <img
            src={photo.url}
            alt=""
            loading="eager"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onError={() => {
              setLoaded(false);
              if (photoIndex + 1 < option.photos.length) {
                setPhotoIndex((current) => current + 1);
              } else {
                setBroken(true);
              }
            }}
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2"
            style={{ backgroundColor: option.group.softColor }}
          >
            <span
              className="grid h-14 w-14 place-items-center rounded-full bg-white"
              style={{ color: option.group.color }}
            >
              <GroupGlyph icon={option.group.icon} className="h-7 w-7" />
            </span>
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-mist">
              Photo unavailable
            </span>
          </div>
        )}

        {photo && !broken && !loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-50">
            <LoaderCircle className="h-5 w-5 animate-spin text-brand-600" />
            <span className="text-[0.52rem] font-bold uppercase tracking-[0.14em] text-mist">
              Loading photo
            </span>
          </div>
        )}

        <span className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-[0.7rem] font-black text-ink">
          {letter}
        </span>

        {answered && (
          <span
            className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white ${
              isCorrect ? "bg-emerald-500" : isChosen ? "bg-rose-500" : "bg-ink/60"
            }`}
          >
            {isCorrect ? (
              <>
                <Check className="h-3 w-3" /> Match
              </>
            ) : isChosen ? (
              <>
                <X className="h-3 w-3" /> Not this
              </>
            ) : (
              "Other"
            )}
          </span>
        )}

        {!answered && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-ink-soft">
            <ImageIcon className="h-3 w-3" /> GBIF photo
          </span>
        )}
      </div>

      {answered && (
        <div className="border-t border-line bg-white px-3 py-2">
          <p className="text-[0.5rem] font-bold uppercase tracking-[0.14em] text-mist">
            {option.group.category}
          </p>
          <p className="text-[0.78rem] font-bold leading-tight text-ink">{option.group.name}</p>
          {(photo?.credit || photoLicense) && (
            <p className="mt-0.5 truncate text-[0.48rem] font-semibold text-mist">
              {photo.credit ? `© ${photo.credit}` : "GBIF record"}
              {photoLicense ? ` · ${photoLicense}` : ""}
            </p>
          )}
        </div>
      )}
    </button>
  );
}

export function QuizPage() {
  const { country } = useCountry();
  const [phase, setPhase] = useState<Phase>("idle");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<0 | 1 | null>(null);
  const [results, setResults] = useState<Array<boolean | null>>(
    Array.from({ length: ROUND_COUNT }, () => null),
  );
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState({ found: 0, scanned: 0 });
  const abortRef = useRef<AbortController | null>(null);

  const currentRound = rounds[index];
  const answered = choice !== null;
  const isLastRound = index === rounds.length - 1;

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    abortRef.current?.abort();
    setPhase("idle");
    setRounds([]);
    setIndex(0);
    setChoice(null);
    setScore(0);
    setResults(Array.from({ length: ROUND_COUNT }, () => null));
  }, [country.code]);

  const start = useCallback(async () => {
    abortRef.current?.abort();
    setScore(0);
    setIndex(0);
    setChoice(null);
    setResults(Array.from({ length: ROUND_COUNT }, () => null));

    const cached = poolCache.get(country.code);
    if (cached && cached.length >= 2) {
      setRounds(buildRounds(cached));
      setPhase("playing");
      return;
    }

    setPhase("loading");
    setProgress({ found: 0, scanned: 0 });

    const controller = new AbortController();
    abortRef.current = controller;
    const pool: PoolEntry[] = [];

    for (let groupIndex = 0; groupIndex < FLYING_GROUPS.length; groupIndex += 1) {
      if (controller.signal.aborted) return;
      if (pool.length >= POOL_TARGET) break;
      const group = FLYING_GROUPS[groupIndex];

      try {
        const page = await fetchPhotoPage(country.code, group, 0, 8, controller.signal);
        const photos = page.photos
          .map((photo) => ({
            url: normalizeUrl(photo.identifier),
            credit: photo.creator,
            license: photo.license,
            pageUrl: photo.pageUrl,
          }))
          .filter((photo, photoIndex, all) => {
            if (!photo.url) return false;
            return all.findIndex((entry) => entry.url === photo.url) === photoIndex;
          });

        if (photos.length > 0) {
          pool.push({ group, photos });
          poolCache.set(country.code, pool);
        }
      } catch {
        if (controller.signal.aborted) return;
      }

      if (controller.signal.aborted) return;
      setProgress({ found: pool.length, scanned: groupIndex + 1 });
    }

    if (pool.length < 2) {
      setPhase("error");
      return;
    }

    setRounds(buildRounds(pool));
    setPhase("playing");
  }, [country.code]);

  const choose = (optionIndex: 0 | 1) => {
    if (choice !== null) return;
    setChoice(optionIndex);
    const correct = optionIndex === currentRound.answerIndex;
    if (correct) setScore((current) => current + 1);
    setResults((current) =>
      current.map((entry, entryIndex) => (entryIndex === index ? correct : entry)),
    );
  };

  const next = () => {
    if (isLastRound) {
      setPhase("results");
      return;
    }
    setIndex((current) => current + 1);
    setChoice(null);
  };

  const answeredCorrectly = answered && choice === currentRound?.answerIndex;
  const targetGroup = currentRound?.options[currentRound.answerIndex].group;

  const resultMessage = useMemo(() => {
    if (score === ROUND_COUNT) return "Perfect flight path.";
    if (score === 4) return "Tantalisingly close.";
    if (score === 3) return "A steady glide.";
    if (score === 2) return "A first solo flight.";
    return "Back to the field notes.";
  }, [score]);

  return (
    <div>
      <section className="relative border-b border-line">
        <div className="container-page relative py-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Field quiz</p>
            <h1 className="mt-4 font-display text-[clamp(3.1rem,6.2vw,5.4rem)] leading-[0.9] tracking-[-0.02em] text-ink">
              Can you match
              <br />
              the <span className="italic text-brand-700">adaptation?</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
              Five rounds, two photographs each. Read a clue about a flying group — its origin,
              propulsion or wings — then pick the animal it describes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {[
                { icon: Sparkles, label: "5 rounds" },
                { icon: ImageIcon, label: "2 live photos" },
                { icon: Compass, label: country.name },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-ink-soft"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-700" /> {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-white">

            {phase === "playing" && currentRound && (
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-brand-700">
                      Round {index + 1} of {rounds.length}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {results.map((result, resultIndex) => (
                        <span
                          key={resultIndex}
                          className={`h-2 w-2 rounded-full transition ${
                            result === true
                              ? "bg-emerald-400"
                              : result === false
                                ? "bg-rose-400"
                                : resultIndex === index
                                  ? "bg-brand-500 ring-4 ring-brand-100"
                                  : "bg-line"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span className="text-[0.65rem] font-bold text-ink">
                      {score} <span className="font-semibold text-mist">{score === 1 ? "point" : "points"}</span>
                    </span>
                  </div>
                </div>

                <div className="px-5 py-6 sm:px-7 sm:py-8">
                  <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                    <div>
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-mist">
                        Field clue {String(index + 1).padStart(2, "0")}
                      </p>
                      <blockquote className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.13] text-ink">
                        “{currentRound.clue}”
                      </blockquote>
                      <p className="mt-4 flex items-center gap-2 text-[0.7rem] font-semibold text-mist">
                        <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                        Which flying group does this describe?
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {currentRound.options.map((option, optionIndex) => (
                        <PhotoCard
                          key={`${index}-${optionIndex}-${option.group.id}`}
                          option={option}
                          letter={optionIndex === 0 ? "A" : "B"}
                          answered={answered}
                          isCorrect={answered && optionIndex === currentRound.answerIndex}
                          isChosen={choice === optionIndex}
                          onSelect={() => choose(optionIndex as 0 | 1)}
                        />
                      ))}
                    </div>
                  </div>

                  {answered && (
                    <div
                      className={`mt-6 flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                        answeredCorrectly
                          ? "border-emerald-200 bg-emerald-50/80"
                          : "border-rose-200 bg-rose-50/80"
                      }`}
                    >
                      <div>
                        <p
                          className={`flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] ${
                            answeredCorrectly ? "text-emerald-700" : "text-rose-700"
                          }`}
                        >
                          {answeredCorrectly ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> That's the one
                            </>
                          ) : (
                            <>
                              <X className="h-3.5 w-3.5" /> Not quite
                            </>
                          )}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                          {answeredCorrectly ? (
                            <>
                              This is <strong className="text-ink">{targetGroup?.name}</strong>.
                              Clue matched.
                            </>
                          ) : (
                            <>
                              The clue belongs to{" "}
                              <strong className="text-ink">{targetGroup?.name}</strong>. Look for
                              it in the next round.
                            </>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.72rem] font-bold text-white transition hover:bg-brand-900"
                      >
                        {isLastRound ? "See results" : "Next round"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {phase !== "playing" && (
              <div className="relative grid gap-8 p-6 sm:p-9 md:grid-cols-[1.08fr_0.92fr] md:items-center">
                <div>
                  {phase === "idle" && (
                    <>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist">
                        Ready when you are
                      </p>
                      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-ink sm:text-5xl">
                        One clue.
                        <br />
                        Two <span className="italic text-brand-700">flyers.</span>
                      </h2>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
                        Photographs come live from GBIF, the clue from the field notes. You have
                        five rounds to read the anatomy and choose the right animal.
                      </p>
                      <button
                        type="button"
                        onClick={start}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-900"
                      >
                        <Play className="h-4 w-4" /> PLAY Q&amp;A
                      </button>
                      <p className="mt-3 text-[0.62rem] font-semibold text-mist">
                        Photos load group by group — this can take a moment.
                      </p>
                    </>
                  )}

                  {phase === "loading" && (
                    <>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist">
                        Preparing the field round
                      </p>
                      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-ink sm:text-5xl">
                        Collecting
                        <br />
                        <span className="italic text-brand-700">photographs.</span>
                      </h2>
                      <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink-soft">
                        <LoaderCircle className="h-4 w-4 animate-spin text-brand-600" />
                        Searching {country.name}&rsquo;s GBIF records…
                      </p>
                      <div className="mt-5 max-w-sm">
                        <div className="h-2 overflow-hidden rounded-full bg-brand-100">
                          <div
                            className="h-full rounded-full bg-brand-500 transition-all duration-500"
                            style={{ width: `${(progress.found / POOL_TARGET) * 100}%` }}
                          />
                        </div>
                        <p className="mt-2 text-[0.62rem] font-semibold text-mist">
                          Found {progress.found} of {POOL_TARGET} photo groups · scanned{" "}
                          {progress.scanned} of {FLYING_GROUPS.length}
                        </p>
                      </div>
                    </>
                  )}

                  {phase === "results" && (
                    <>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist">
                        Round complete
                      </p>
                      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-ink sm:text-5xl">
                        {resultMessage}
                      </h2>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
                        You matched <strong className="text-ink">{score}</strong> of{" "}
                        {rounds.length} adaptations. The photographs stay tied to their GBIF
                        records — follow a group to read the full field notes.
                      </p>
                      <div className="mt-5 flex items-center gap-2">
                        {results.map((result, resultIndex) => (
                          <span
                            key={resultIndex}
                            className={`grid h-8 w-8 place-items-center rounded-full text-[0.65rem] font-bold ${
                              result
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-rose-100 text-rose-700"
                            }`}
                          >
                            {result ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={start}
                          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-900"
                        >
                          <RefreshCw className="h-4 w-4" /> Play again
                        </button>
                        <Link
                          to="/species"
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-bold text-ink-soft transition hover:border-brand-300 hover:text-ink"
                        >
                          <Compass className="h-4 w-4" /> Species index
                        </Link>
                      </div>
                    </>
                  )}

                  {phase === "error" && (
                    <>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist">
                        No photographs found
                      </p>
                      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-ink sm:text-5xl">
                        The sky is quiet here.
                      </h2>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
                        We could not gather enough GBIF photographs for {country.name}. Choose
                        another country from the header, or try the search again.
                      </p>
                      <button
                        type="button"
                        onClick={start}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-900"
                      >
                        <RefreshCw className="h-4 w-4" /> Try again
                      </button>
                    </>
                  )}
                </div>

                <div className="relative hidden md:block">
                  <div className="rounded-2xl border border-line bg-brand-50 p-5">
                    {phase === "results" ? (
                      <div className="flex flex-col items-center justify-center py-8 text-center">
                        <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-amber-500">
                          <Trophy className="h-9 w-9" />
                        </span>
                        <p className="mt-4 font-display text-6xl leading-none text-ink">
                          {score}
                          <span className="text-2xl text-mist">/{rounds.length}</span>
                        </p>
                        <p className="mt-2 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-mist">
                          adaptations matched
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {[
                          {
                            icon: Sparkles,
                            title: "Read the clue",
                            text: "Origin, propulsion or wing anatomy — one sentence at a time.",
                          },
                          {
                            icon: ImageIcon,
                            title: "Compare the photos",
                            text: "Two real GBIF observations, drawn from different groups.",
                          },
                          {
                            icon: Trophy,
                            title: "Match five rounds",
                            text: "Pick the animal that belongs to the clue and build your score.",
                          },
                        ].map(({ icon: Icon, title, text }, stepIndex) => (
                          <div
                            key={title}
                            className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3.5"
                          >
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[0.7rem] font-bold text-ink">
                                {String(stepIndex + 1).padStart(2, "0")} · {title}
                              </p>
                              <p className="mt-0.5 text-[0.7rem] leading-relaxed text-ink-soft">
                                {text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-center text-[0.6rem] font-semibold text-mist">
                    Photographs © their GBIF recorders · licences vary
                  </p>
                </div>
              </div>
            )}
          </div>

          {phase === "playing" && (
            <p className="mt-4 text-center text-[0.62rem] font-semibold text-mist">
              Photographs load live from GBIF. Some observations may show specimens rather than
              living animals.
            </p>
          )}
        </div>

        {phase === "idle" && (
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
            <Link
              to="/wings"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-brand-300 hover:bg-cloud"
            >
              <div>
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-mist">
                  Study first
                </p>
                <p className="mt-1 font-display text-2xl text-ink">The wing atlas</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-brand-700 transition" />
            </Link>
            <Link
              to="/species"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-brand-300 hover:bg-cloud"
            >
              <div>
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-mist">
                  Read the notes
                </p>
                <p className="mt-1 font-display text-2xl text-ink">The species index</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-brand-700 transition" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
