import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useScroll, useMotionValueEvent } from "framer-motion";

const ACCENT = "#2dd4bf";
const BLUE = "#0ea5e9";
const GOLD = "#f4bf4f";

/* marcos da trajetória — posições ao longo de um caminho serpenteante */
const MILESTONES = [
  { label: "2022 · SENAI — Técnico em Redes", pos: [0, 0, 0] },
  { label: "2022 · Grammer — Aprendiz", pos: [6, 2, -12] },
  { label: "2023 · Capricórnio — Aprendiz de TI", pos: [-3, -2, -26] },
  { label: "2024 · Capricórnio — Assistente de TI", pos: [7, 1, -40] },
  { label: "2026 · Analista de TI Jr.", pos: [-5, 3, -55] },
  { label: "agora · AIOps & IA — Orion, Digital Twin…", pos: [0, -1, -70], final: true },
];

const curve = new THREE.CatmullRomCurve3(
  MILESTONES.map((m) => new THREE.Vector3(...m.pos)),
  false,
  "catmullrom",
  0.6
);

function MilestoneNode({ label, pos, final }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
    ref.current.scale.setScalar(s);
  });
  const color = final ? GOLD : ACCENT;
  return (
    <group position={pos}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} roughness={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
      </mesh>
      <pointLight color={color} intensity={4} distance={8} />
      <Html center distanceFactor={14} position={[0, 1.1, 0]} zIndexRange={[10, 0]}>
        <div className={`j-node-label${final ? " final" : ""}`}>{label}</div>
      </Html>
    </group>
  );
}

/* câmera voa pelo caminho conforme o progresso do scroll */
function FlyCamera({ progressRef }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3());
  useFrame(() => {
    const t = Math.min(Math.max(progressRef.current, 0), 0.999);
    const target = curve.getPointAt(t);
    camera.position.lerp(target, 0.07);
    const ahead = curve.getPointAt(Math.min(t + 0.03, 1));
    look.current.lerp(ahead, 0.1);
    camera.lookAt(look.current);
  });
  return null;
}

/* trilha luminosa conectando os marcos */
function Trail() {
  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, 240, 0.05, 8, false),
    []
  );
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial color={ACCENT} transparent opacity={0.35} />
    </mesh>
  );
}

export default function Journey3D() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [stage, setStage] = useState(0);
  const [pct, setPct] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progressRef.current = v;
    setPct(v);
    const idx = Math.min(
      MILESTONES.length - 1,
      Math.floor(v * MILESTONES.length + 0.35)
    );
    setStage(idx);
  });

  return (
    <section className="journey" id="jornada" ref={sectionRef}>
      <div className="journey-sticky">
        <Canvas
          camera={{ position: [0, 0, 4], fov: 62, near: 0.1, far: 120 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#0b0f14"]} />
          <fog attach="fog" args={["#0b0f14", 10, 34]} />
          <ambientLight intensity={0.5} />
          <Stars radius={60} depth={40} count={2500} factor={4} saturation={0} fade speed={0.5} />
          <Trail />
          {MILESTONES.map((m) => (
            <MilestoneNode key={m.label} {...m} />
          ))}
          <FlyCamera progressRef={progressRef} />
        </Canvas>
        <div className="journey-hud" aria-hidden="true">
          <span className="journey-hud-stage">{MILESTONES[stage].label}</span>
          <span className="journey-hud-bar"><span style={{ width: `${pct * 100}%` }} /></span>
          <span className="journey-hud-hint">↓ role para percorrer a trajetória</span>
        </div>
      </div>
    </section>
  );
}
