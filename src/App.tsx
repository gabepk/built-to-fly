import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Compass, LoaderCircle } from "lucide-react";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SpeciesPage } from "./pages/SpeciesPage";
import { SpeciesDetailPage } from "./pages/SpeciesDetailPage";
import { WingsPage } from "./pages/WingsPage";
import { ComingSoonPage } from "./pages/ComingSoonPage";
import { QuizPage } from "./pages/QuizPage";

const MapPage = lazy(() =>
  import("./pages/MapPage").then((module) => ({ default: module.MapPage })),
);

function RouteLoading({ label }: { label: string }) {
  return (
    <div className="container-page py-20 sm:py-28">
      <div className="soft-card flex flex-col items-center justify-center px-6 py-16 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-100 text-brand-700">
          <LoaderCircle className="h-5 w-5 animate-spin" />
        </span>
        <p className="mt-4 font-display text-2xl text-ink">{label}</p>
      </div>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="species" element={<SpeciesPage />} />
        <Route path="species/:id" element={<SpeciesDetailPage />} />
        <Route path="wings" element={<WingsPage />} />
        <Route
          path="map"
          element={
            <Suspense fallback={<RouteLoading label="Unfolding the map…" />}>
              <MapPage />
            </Suspense>
          }
        />
        <Route path="quiz" element={<QuizPage />} />
        <Route
          path="*"
          element={
            <ComingSoonPage
              eyebrow="Lost in the clouds"
              title="This page has flown away."
              description="The address you followed does not exist. Head back to the field guide and choose another flight path."
              icon={<Compass className="h-7 w-7" />}
              next={["Species index", "Wing atlas", "Map room", "Field quiz"]}
            />
          }
        />
      </Route>
    </Routes>
  );
}
