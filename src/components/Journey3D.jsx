import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { useScroll, useMotionValueEvent } from "framer-motion";
import FpsCap from "./FpsCap.jsx";

const ACCENT = "#2dd4bf";
const GOLD = "#f4bf4f";
const R = 3;

/* marcos da carreira posicionados na superfície do globo (lat/lon) */
const MILESTONES = [
  { label: "2022 · SENAI — Técnico em Redes", lat: 25, lon: -20, color: ACCENT },
  { label: "2022 · Grammer — Aprendiz", lat: -15, lon: 35, color: ACCENT },
  { label: "2023 · Capricórnio — Aprendiz de TI", lat: 40, lon: 85, color: ACCENT },
  { label: "2024 · Assistente de TI", lat: 5, lon: 145, color: ACCENT },
  { label: "2026 · Analista de TI Jr.", lat: -30, lon: -115, color: ACCENT },
  { label: "agora · AIOps & IA", lat: 50, lon: -175, color: GOLD },
];

function toVec(lat, lon, radius = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const tmpScale = new THREE.Vector3();

/* cada marco materializa-se no globo quando o scroll passa do seu ponto */
function Milestone({ pos, color, appear, progressRef }) {
  const dot = useRef(null);
  const halo = useRef(null);
  useFrame(() => {
    const target = progressRef.current >= appear ? 1 : 0.001;
    if (dot.current) {
      dot.current.scale.lerp(tmpScale.setScalar(target), 0.1);
    }
    if (halo.current) {
      halo.current.rotation.y += 0.01;
      halo.current.material.opacity = THREE.MathUtils.lerp(
        halo.current.material.opacity,
        target * 0.3,
        0.08
      );
    }
  });
  return (
    <group position={pos}>
      <mesh ref={dot} scale={0.001}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0} />
      </mesh>
    </group>
  );
}

/* arco entre dois marcos que se desenha com o scroll */
function Arc({ from, to, start, end, color = ACCENT, progressRef }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => {
    const a = toVec(from.lat, from.lon);
    const b = toVec(to.lat, to.lon);
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.45);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    return new THREE.TubeGeometry(curve, 48, 0.015, 6, false);
  }, [from, to]);
  useFrame(() => {
    if (!mesh.current) return;
    const total = geometry.index ? geometry.index.count : geometry.attributes.position.count;
    const t = THREE.MathUtils.clamp((progressRef.current - start) / (end - start), 0, 1);
    mesh.current.geometry.setDrawRange(0, Math.floor(total * t));
    mesh.current.material.opacity = t > 0 ? 0.75 : 0;
  });
  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0} />
    </mesh>
  );
}

/* globo base em wireframe girando + leve parallax de mouse na câmera */
function BaseGlobe() {
  const globe = useRef(null);
  const { camera, pointer } = useThree();
  useFrame((state) => {
    if (globe.current) {
      globe.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.03;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={globe}>
      <mesh>
        <sphereGeometry args={[R, 36, 36]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R * 0.995, 24, 24]} />
        <meshBasicMaterial color="#0d141d" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

/* pontos e arcos giram junto com o globo */
function Content({ progressRef, appears, positions }) {
  const group = useRef(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  return (
    <group ref={group}>
      {MILESTONES.map((m, i) => (
        <Milestone
          key={m.label}
          pos={positions[i]}
          color={m.color}
          appear={appears[i]}
          progressRef={progressRef}
        />
      ))}
      {MILESTONES.slice(0, -1).map((m, i) => (
        <Arc
          key={`arc-${i}`}
          from={m}
          to={MILESTONES[i + 1]}
          start={appears[i]}
          end={appears[i + 1]}
          color={MILESTONES[i + 1].color}
          progressRef={progressRef}
        />
      ))}
    </group>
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

  const n = MILESTONES.length;
  const appears = MILESTONES.map((_, i) => 0.06 + (i / n) * 0.9);
  const positions = MILESTONES.map((m) => toVec(m.lat, m.lon));

  return (
    <section className="journey" id="jornada" ref={sectionRef}>
      <div className="journey-sticky">
        <Canvas
          camera={{ position: [0, 0, 9.5], fov: 50 }}
          dpr={[1, 1.5]}
          frameloop="demand"
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        >
          <FpsCap />
          <color attach="background" args={["#0b0f14"]} />
          <ambientLight intensity={0.5} />
          <Stars radius={50} depth={30} count={900} factor={2.5} saturation={0} fade speed={0.3} />
          <BaseGlobe />
          <Content progressRef={progressRef} appears={appears} positions={positions} />
        </Canvas>
        <div className="journey-hud" aria-hidden="true">
          <span className="journey-hud-stage">{MILESTONES[stage].label}</span>
          <span className="journey-hud-bar"><span style={{ width: `${pct * 100}%` }} /></span>
          <span className="journey-hud-hint">↓ role para gerar a sua trajetória</span>
        </div>
      </div>
    </section>
  );
}
