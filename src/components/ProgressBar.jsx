import { useEffect, useRef, useState } from "react";

export default function ProgressBar() {
  const [pct, setPct] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const p = max > 0 ? (window.scrollY / max) * 100 : 0;
        setPct(p);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="progress-bar" aria-hidden="true">
      <span id="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
