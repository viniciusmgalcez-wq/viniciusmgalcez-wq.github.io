import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

/* renderiza o canvas sob demanda em ~60 fps, independente da taxa do monitor */
export default function FpsCap({ fps = 60 }) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const step = 1000 / fps;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (t - last >= step - 1) {
        last = t;
        invalidate();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [invalidate, fps]);

  return null;
}
