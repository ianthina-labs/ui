import * as React from "react";
import { cn } from "../../utils/cn";
import { LiveShell, type LiveShellProps, type LiveShellState } from "./LiveShell";
import { shellGeometry40, fittedChambers, CHAMBER_SHADES } from "../../geometry/shell";

export interface LiveShell3DProps extends Omit<LiveShellProps, "staticFallback"> {
  /** When three/r3f unavailable, always falls back to LiveShell SVG. */
  forceFallback?: boolean;
}

type R3F = typeof import("@react-three/fiber");
type Drei = typeof import("@react-three/drei");
type Three = typeof import("three");

function ShellMesh({
  progress,
  state,
  three,
}: {
  progress: number;
  state: LiveShellState;
  three: Three;
}) {
  const geo = React.useMemo(() => shellGeometry40(), []);
  const { polygons } = React.useMemo(() => fittedChambers(geo, 2, 0.08), [geo]);
  const lit = Math.round(Math.min(1, Math.max(0, progress)) * polygons.length);
  const group = React.useRef<InstanceType<Three["Group"]>>(null);

  React.useEffect(() => {
    let raf = 0;
    const spin = () => {
      if (group.current) {
        const speed = state === "thinking" ? 0.012 : state === "working" ? 0.02 : 0.004;
        group.current.rotation.y += speed;
        group.current.rotation.x = Math.sin(performance.now() / 1800) * 0.12;
      }
      raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  return (
    <group ref={group as React.RefObject<never>} rotation={[0.4, 0.6, 0]}>
      {polygons.map((pts, i) => {
        const coords = pts.split(" ").map((p) => {
          const [x, y] = p.split(",").map(Number) as [number, number];
          return [(x - 256) / 180, -(y - 256) / 180, 0] as [number, number, number];
        });
        if (coords.length < 3) return null;
        const shape = new three.Shape();
        shape.moveTo(coords[0]![0], coords[0]![1]);
        for (let c = 1; c < coords.length; c++) shape.lineTo(coords[c]![0], coords[c]![1]);
        shape.closePath();
        const on = i < lit;
        const color = on
          ? (CHAMBER_SHADES[Math.min(polygons.length - 1 - i, CHAMBER_SHADES.length - 1)] ?? "#7B4EFF")
          : "#1a1530";
        return (
          <mesh key={i} position={[0, 0, on ? 0.04 * (i % 3) : 0]}>
            <extrudeGeometry args={[shape, { depth: on ? 0.12 : 0.04, bevelEnabled: false }]} />
            <meshStandardMaterial
              color={color}
              emissive={on ? "#7B4EFF" : "#000000"}
              emissiveIntensity={state === "thinking" ? 0.35 : on ? 0.15 : 0}
              roughness={0.45}
              metalness={0.2}
            />
          </mesh>
        );
      })}
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 2]} intensity={1.1} color="#c9b8ff" />
      <pointLight position={[-2, -1, 3]} intensity={0.4} color="#7B4EFF" />
    </group>
  );
}

/**
 * Optional R3F LiveShell. Dynamically imports three / fiber / drei.
 * If peers are missing, renders animated SVG LiveShell.
 */
export function LiveShell3D({
  size = 280,
  progress = 0.45,
  state = "idle",
  forceFallback = false,
  className,
  ...rest
}: LiveShell3DProps) {
  const [mods, setMods] = React.useState<{
    fiber: R3F;
    drei: Drei;
    three: Three;
  } | null>(null);
  const [failed, setFailed] = React.useState(forceFallback);

  React.useEffect(() => {
    if (forceFallback) return;
    let cancelled = false;
    Promise.all([
      import("@react-three/fiber"),
      import("@react-three/drei"),
      import("three"),
    ])
      .then(([fiber, drei, three]) => {
        if (!cancelled) setMods({ fiber, drei, three });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [forceFallback]);

  if (failed || !mods) {
    return (
      <div className={cn("ia-live-shell-3d ia-live-shell-3d--fallback", className)} style={{ width: size, height: size }}>
        <LiveShell size={size} progress={progress} state={state} {...rest} />
      </div>
    );
  }

  const { Canvas } = mods.fiber;
  const { OrbitControls } = mods.drei;

  return (
    <div className={cn("ia-live-shell-3d", className)} style={{ width: size, height: size }}>
      <Canvas camera={{ position: [0, 0, 3.2], fov: 42 }} dpr={[1, 1.75]}>
        <color attach="background" args={["#00000000"]} />
        <ShellMesh progress={progress} state={state} three={mods.three} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={state === "idle"} autoRotateSpeed={0.6} />
      </Canvas>
    </div>
  );
}
