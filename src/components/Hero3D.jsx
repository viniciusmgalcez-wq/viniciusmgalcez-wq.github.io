import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#2dd4bf";
const BLUE = "#0ea5e9";

/* icosaedro central em wireframe, girando e respirando */
function Core() {
  const mesh = useRef(null);
  const inner = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.15;
      mesh.current.rotation.y = t * 0.2;
      const s = 1 + Math.sin(t * 0.8) * 0.04;
      mesh.current.scale.setScalar(s);
    }
    if (inner.current) {
      inner.current.rotation.x = -t * 0.25;
      inner.current.rotation.y = -t * 0.15;
    }
  });
  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.6} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.9}
          roughness={0.3}
        />
      </mesh>
      <pointLight color={ACCENT} intensity={6} distance={7} />
    </group>
  );
}

/* anel toroidal orbitando o núcleo */
function Ring() {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = t * 0.1;
    ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.12;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.6, 0.02, 8, 128]} />
      <meshBasicMaterial color={ACCENT} transparent opacity={0.5} />
    </mesh>
  );
}

/* fragmentos geométricos flutuando ao redor */
function Fragments({ count = 14 }) {
  const items = useMemo(() => {
    const arr = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < count; i++) {
      const type = Math.floor(rand() * 3);
      arr.push({
        type,
        pos: [(rand() - 0.5) * 12, (rand() - 0.5) * 6, (rand() - 0.5) * 5 - 1],
        scale: 0.08 + rand() * 0.16,
        speed: 0.6 + rand() * 1.4,
        color: rand() > 0.5 ? ACCENT : BLUE,
      });
    }
    return arr;
  }, [count]);

  return items.map((it, i) => (
    <Float key={i} speed={it.speed} rotationIntensity={1.6} floatIntensity={2}>
      <mesh position={it.pos} scale={it.scale}>
        {it.type === 0 ? (
          <octahedronGeometry args={[1, 0]} />
        ) : it.type === 1 ? (
          <boxGeometry args={[1, 1, 1]} />
        ) : (
          <torusKnotGeometry args={[1, 0.35, 64, 8]} />
        )}
        <meshBasicMaterial color={it.color} wireframe transparent opacity={0.5} />
      </mesh>
    </Float>
  ));
}

/* câmera com parallax suave seguindo o mouse */
function CameraParallax() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.4} />
        <CameraParallax />
        <Stars radius={40} depth={30} count={1200} factor={3} saturation={0} fade speed={0.6} />
        <Core />
        <Ring />
        <Fragments />
      </Canvas>
    </div>
  );
}
