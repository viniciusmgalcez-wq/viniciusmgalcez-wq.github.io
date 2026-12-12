import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

const ACCENT = "#2dd4bf";

/* globo minimalista em wireframe girando lentamente */
function Globe() {
  const outer = useRef(null);
  const core = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.1;
      outer.current.rotation.x = Math.sin(t * 0.15) * 0.12;
    }
    if (core.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.12;
      core.current.scale.setScalar(s);
    }
  });
  return (
    <group>
      <mesh ref={outer}>
        <sphereGeometry args={[2.1, 28, 28]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.14} />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
      <pointLight color={ACCENT} intensity={5} distance={6} />
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.4} />
        <Stars radius={40} depth={30} count={700} factor={2.5} saturation={0} fade speed={0.4} />
        <Globe />
      </Canvas>
    </div>
  );
}
