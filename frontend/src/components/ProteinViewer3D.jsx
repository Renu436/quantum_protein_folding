import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import {
  Boxes,
  Eye,
  EyeOff,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from "lucide-react";

const RESIDUE_COLORS = {
  H: "#22d3ee",
  P: "#a78bfa",
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function Residue({ position, residue, index, hovered, onHover, geometry }) {
  const isHovered = hovered === index;

  return (
    <mesh
      position={position}
      geometry={geometry}
      scale={isHovered ? 1.5 : 1}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(index);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "auto";
      }}
    >
      <meshStandardMaterial
        color={RESIDUE_COLORS[residue] || RESIDUE_COLORS.P}
        emissive={RESIDUE_COLORS[residue] || RESIDUE_COLORS.P}
        emissiveIntensity={isHovered ? 1.5 : 0.5}
        roughness={0.3}
        metalness={0.25}
      />
    </mesh>
  );
}

function Bonds({ points }) {
  const segments = useMemo(() => {
    const list = [];
    for (let i = 0; i < points.length - 1; i += 1) {
      list.push([points[i], points[i + 1]]);
    }
    return list;
  }, [points]);

  return segments.map(([a, b], index) => (
    <Line
      key={`bond-${index}`}
      points={[a, b]}
      color="#7dd3fc"
      lineWidth={2.4}
      transparent
      opacity={0.6}
    />
  ));
}

function HydrophobicContacts({ points, residues }) {
  const contacts = useMemo(() => {
    if (!residues) return [];
    const map = new Map(points.map((p, index) => [`${p[0]},${p[1]},${p[2]}`, index]));
    const offsets = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1],
    ];
    const found = [];
    for (let i = 0; i < points.length; i += 1) {
      if (residues[i] !== "H") continue;
      const [x, y, z] = points[i];
      for (const [dx, dy, dz] of offsets) {
        const j = map.get(`${x + dx},${y + dy},${z + dz}`);
        if (j === undefined || Math.abs(i - j) <= 1 || residues[j] !== "H") continue;
        if (i < j) found.push([points[i], points[j]]);
      }
    }
    return found;
  }, [points, residues]);

  return contacts.map(([a, b], index) => (
    <Line
      key={`contact-${index}`}
      points={[a, b]}
      color="#f0abfc"
      lineWidth={1.2}
      dashed
      dashSize={0.12}
      gapSize={0.1}
      transparent
      opacity={0.5}
    />
  ));
}

function StructureGroup({ points, residues, hovered, setHovered, geometry }) {
  const groupRef = useRef(null);
  const entryRef = useRef(prefersReducedMotion() ? null : { t: 0 });

  const center = useMemo(() => {
    if (points.length === 0) return [0, 0, 0];
    const sums = points.reduce(
      (acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]],
      [0, 0, 0],
    );
    return sums.map((s) => s / points.length);
  }, [points]);

  useFrame((_, delta) => {
    if (!entryRef.current || !groupRef.current) return;
    entryRef.current.t += delta;
    const t = Math.min(entryRef.current.t / 1.6, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    groupRef.current.rotation.y = (1 - eased) * Math.PI * 0.75;
    groupRef.current.rotation.x = (1 - eased) * 0.5;
    if (t >= 1) entryRef.current = null;
  });

  return (
    <group ref={groupRef} position={[-center[0], -center[1], -center[2]]}>
      {points.map((p, index) => (
        <Residue
          key={`residue-${index}`}
          position={p}
          residue={residues[index] ?? "P"}
          index={index}
          hovered={hovered}
          onHover={setHovered}
          geometry={geometry}
        />
      ))}
      <Bonds points={points} />
      <HydrophobicContacts points={points} residues={residues} />
    </group>
  );
}

function ViewerCanvas({ points, residues, hovered, setHovered, autoRotate }) {
  const controlsRef = useRef(null);

  // One geometry instance shared by every residue mesh; disposed on unmount.
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(0.3, 20, 20), []);

  useEffect(
    () => () => {
      sphereGeometry.dispose();
    },
    [sphereGeometry],
  );

  return (
    <div className="relative h-[26rem] w-full overflow-hidden rounded-xl sm:h-[30rem]">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [7, 5, 9], fov: 45 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#050914"]} />
        <fog attach="fog" args={["#050914", 18, 38]} />

        <ambientLight intensity={0.55} color="#9db4ff" />
        <directionalLight position={[6, 9, 6]} intensity={1.4} color="#cfe6ff" castShadow />
        <directionalLight position={[-7, -4, -6]} intensity={0.5} color="#a78bfa" />
        <pointLight position={[0, 6, 0]} intensity={20} color="#22d3ee" distance={24} />

        <StructureGroup
          points={points}
          residues={residues}
          hovered={hovered}
          setHovered={setHovered}
          geometry={sphereGeometry}
        />

        <gridHelper args={[26, 26, "#13233f", "#0b1120"]} position={[0, -7, 0]} />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.08}
          autoRotate={autoRotate}
          autoRotateSpeed={1.1}
          minDistance={3}
          maxDistance={40}
        />
      </Canvas>

      <button
        type="button"
        onClick={() => controlsRef.current?.reset()}
        className="focus-ring glass-panel absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-medium text-slate-300 hover:text-cyan-200"
      >
        <RotateCcw size={13} />
        Reset camera
      </button>
    </div>
  );
}

function EmptyStructureState() {
  return (
    <div className="flex h-[26rem] w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-600/40 bg-slate-950/40 p-8 text-center sm:h-[30rem]">
      <span className="glass-inset rounded-2xl p-3 text-slate-400">
        <Boxes size={24} strokeWidth={1.5} />
      </span>
      <p className="font-display text-sm font-semibold text-slate-200">
        Structural coordinates unavailable
      </p>
      <p className="max-w-md text-xs leading-relaxed text-slate-500">
        The backend response for this run did not include lattice positions, so no 3D
        conformation can be rendered without fabricating a structure. Re-run the
        simulation to request fresh coordinates.
      </p>
    </div>
  );
}

export default function ProteinViewer3D({ data, status }) {
  const [hovered, setHovered] = useState(null);
  const [autoRotate, setAutoRotate] = useState(!prefersReducedMotion());
  const [visible, setVisible] = useState(true);
  const [frameIndex, setFrameIndex] = useState(null);
  const [playing, setPlaying] = useState(false);

  const residues = useMemo(() => (data?.sequence ? data.sequence.split("") : []), [data]);
  const animationFrames = data?.animation ?? null;

  const positions = useMemo(() => {
    if (!data?.positions) return [];
    const source =
      frameIndex != null && animationFrames && animationFrames[frameIndex]
        ? animationFrames[frameIndex]
        : data.positions;
    return source;
  }, [data, frameIndex, animationFrames]);

  useEffect(() => {
    setHovered(null);
    setFrameIndex(null);
    setPlaying(false);
  }, [data]);

  useEffect(() => {
    if (!playing || !animationFrames) return undefined;
    const id = setInterval(() => {
      setFrameIndex((current) => {
        const next = current == null ? 1 : Math.min(current + 1, animationFrames.length - 1);
        if (next >= animationFrames.length - 1) setPlaying(false);
        return next;
      });
    }, 260);
    return () => clearInterval(id);
  }, [playing, animationFrames]);

  const hoveredInfo = useMemo(() => {
    if (hovered == null) return null;
    const p = positions[hovered];
    const residue = residues[hovered] ?? "?";
    return {
      index: hovered,
      residue,
      label: residue === "H" ? "Hydrophobic (H)" : "Polar (P)",
      coords: p ? `(${p[0]}, ${p[1]}, ${p[2]})` : "—",
    };
  }, [hovered, positions, residues]);

  const controlsActive = status === "success" && Boolean(data?.positions?.length);

  return (
    <section id="visualization" className="scroll-mt-24">
      <div className="mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-300/80">Visualization workspace</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
          Interactive 3D protein model
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Backend lattice coordinates rendered with React Three Fiber. Cyan residues are hydrophobic (H),
          violet residues are polar (P), solid lines are chain bonds, and dashed magenta lines mark
          non-adjacent hydrophobic contacts stabilizing the fold.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pb-4">
        <button
          type="button"
          disabled={!controlsActive}
          onClick={() => setVisible((v) => !v)}
          className="focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {visible ? <EyeOff size={14} /> : <Eye size={14} />}
          {visible ? "Hide structure" : "Show structure"}
        </button>

        <button
          type="button"
          disabled={!controlsActive || !visible}
          onClick={() => setAutoRotate((v) => !v)}
          className={`focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
            autoRotate && controlsActive ? "text-cyan-200" : "text-slate-300 hover:text-cyan-200"
          }`}
        >
          <RotateCw size={14} />
          Auto-rotation {autoRotate ? "on" : "off"}
        </button>

        <button
          type="button"
          disabled={!controlsActive || !animationFrames}
          onClick={() => {
            if (frameIndex == null || frameIndex >= animationFrames.length - 1) {
              setFrameIndex(0);
            }
            setPlaying((v) => !v);
          }}
          className="focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? "Pause folding" : "Play folding frames"}
        </button>

        {animationFrames ? (
          <input
            type="range"
            min={0}
            max={animationFrames.length - 1}
            value={frameIndex ?? animationFrames.length - 1}
            onChange={(event) => {
              setPlaying(false);
              setFrameIndex(Number(event.target.value));
            }}
            disabled={!controlsActive || !visible}
            aria-label="Folding animation frame"
            className="h-1.5 w-40 cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-400"
          />
        ) : null}
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: visible ? 1 : 0.25, scale: visible ? 1 : 0.985 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="glass-panel relative rounded-2xl p-2"
      >
        {controlsActive ? (
          <ViewerCanvas
            points={positions}
            residues={residues}
            hovered={hovered}
            setHovered={setHovered}
            autoRotate={autoRotate && visible}
          />
        ) : (
          <EmptyStructureState />
        )}

        <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex flex-col gap-1.5">
          {hoveredInfo ? (
            <motion.div
              key={hoveredInfo.index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel pointer-events-auto rounded-xl px-3.5 py-2.5"
            >
              <p className="font-display text-xs font-semibold text-slate-100">
                Residue #{hoveredInfo.index + 1} · {hoveredInfo.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                lattice {hoveredInfo.coords}
              </p>
            </motion.div>
          ) : (
            <div className="glass-panel rounded-xl px-3.5 py-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MousePointerClick size={12} />
                Hover a residue · drag to orbit · scroll to zoom · right-drag to pan
              </span>
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute right-4 top-16 z-10 flex flex-col items-end gap-1.5">
          <span className="glass-panel rounded-full px-3 py-1 text-[10px] text-cyan-200">H hydrophobic</span>
          <span className="glass-panel rounded-full px-3 py-1 text-[10px] text-violet-200">P polar</span>
        </div>
      </motion.div>
    </section>
  );
}
