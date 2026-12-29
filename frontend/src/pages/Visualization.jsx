import { lazy, Suspense } from "react";
import SimulationLoader from "../components/Loader";

// The Three.js bundle is code-split and only fetched when the user reaches
// the visualization section.
const ProteinViewer3D = lazy(() => import("../components/ProteinViewer3D"));

export default function Visualization({ data, status }) {
  return (
    <Suspense fallback={<SimulationLoader compact />}>
      <ProteinViewer3D data={data} status={status} />
    </Suspense>
  );
}
