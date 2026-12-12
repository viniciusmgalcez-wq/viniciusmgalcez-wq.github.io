import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import FpsCap from "./FpsCap.jsx";

const ACCENT = "#2dd4bf";

/* globo minimalista em wireframe girando lentamente */
function Globe() {
  const outer = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.1;
      outer.current.rotation.x = Math.sin(t * 0.15) * 0.12;
    }
  });
  return (
    <group>
      <mesh ref={outer}>
        <sphereGeometry args={[2.1, 28, 28]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <FpsCap />
        <ambientLight intensity={0.4} />
        <Stars radius={40} depth={30} count={700} factor={2.5} saturation={0} fade speed={0.4} />
        <Globe />
      </Canvas>
    </div>
  );
}
