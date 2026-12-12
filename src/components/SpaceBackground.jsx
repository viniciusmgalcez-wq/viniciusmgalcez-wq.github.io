import { useEffect, useRef } from "react";

const rand = (a, b) => a + Math.random() * (b - a);

export default function SpaceBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let w = 0;
    let h = 0;
    let stars = [];
    let clusters = [];
    let meteors = [];
    let nextMeteor = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: Math.round((w * h) / 9000) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.4, 1.4),
        base: rand(0.25, 0.8),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.0008, 0.002),
      }));

      clusters = [];
      const n = Math.max(4, Math.round(w / 380));
      for (let c = 0; c < n; c++) {
        const cx = rand(w * 0.08, w * 0.92);
        const cy = rand(h * 0.05, h * 0.95);
        clusters.push(
          Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => ({
            x: cx + rand(-90, 90),
            y: cy + rand(-70, 70),
          }))
        );
      }

      meteors = [];
      nextMeteor = performance.now() + 1800;
    };

    const FRAME = 1000 / 60;
    let last = 0;

    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < FRAME - 1) return;
      last = t;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const tw = s.base + Math.sin(t * s.speed + s.phase) * 0.25;
        ctx.globalAlpha = Math.max(0.05, tw);
        ctx.fillStyle = "#cfe9ff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(45, 212, 191, 0.16)";
      for (const pts of clusters) {
        ctx.beginPath();
        for (let i = 0; i < pts.length - 1; i++) {
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
        }
        ctx.stroke();
      }
      const glow = 0.35 + Math.sin(t * 0.0012) * 0.15;
      ctx.fillStyle = "#2dd4bf";
      for (const pts of clusters) {
        for (const p of pts) {
          ctx.globalAlpha = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (t > nextMeteor) {
        meteors.push({
          x: rand(w * 0.1, w * 0.9),
          y: rand(-20, h * 0.3),
          vx: rand(4, 8) * (Math.random() < 0.5 ? -1 : 1),
          vy: rand(3, 6),
          len: rand(120, 220),
          life: 1,
        });
        nextMeteor = t + rand(3500, 8000);
      }
      ctx.globalAlpha = 1;
      ctx.lineCap = "round";
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;
        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(210, 255, 245, ${0.9 * m.life})`);
        grad.addColorStop(1, "rgba(45, 212, 191, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.008;
        if (m.life <= 0 || m.y > h + 40 || m.x < -240 || m.x > w + 240) meteors.splice(i, 1);
      }
    };

    build();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(FRAME);
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener("resize", build);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <canvas ref={ref} className="space-bg" aria-hidden="true" />;
}
