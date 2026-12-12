import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const PHRASES = [
  "Vinicius Sales Galcez",
  "redes + automação",
  "Zabbix → AIOps",
  "IA aplicada a operações",
];

const STATS = [
  { count: 3, suffix: "", label: "anos em TI" },
  { count: 10, suffix: "+", label: "certificações" },
  { count: 8, suffix: "", label: "repositórios no GitHub" },
];

function useTyping(reduceMotion) {
  const [text, setText] = useState(reduceMotion ? PHRASES[0] : "");
  useEffect(() => {
    if (reduceMotion) return;
    let idx = 0, char = 0, deleting = false, timer;
    const tick = () => {
      const phrase = PHRASES[idx];
      char += deleting ? -1 : 1;
      setText(phrase.slice(0, char));
      let delay = deleting ? 40 : 85;
      if (!deleting && char === phrase.length) {
        delay = 2000;
        deleting = true;
      } else if (deleting && char === 0) {
        deleting = false;
        idx = (idx + 1) % PHRASES.length;
        delay = 400;
      }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [reduceMotion]);
  return text;
}

function Counter({ count, suffix }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const step = (t) => {
            const p = Math.min((t - t0) / 1200, 1);
            setVal(Math.round(count * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [count]);

  return (
    <span className="stat-num" ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typed = useTyping(reduceMotion);
  const photoRef = useRef(null);
  const innerRef = useRef(null);

  /* tilt 3D na foto */
  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const wrap = photoRef.current?.parentElement;
    if (!wrap) return;
    const move = (e) => {
      const r = photoRef.current.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
      photoRef.current.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`;
    };
    const leave = () => {
      photoRef.current.style.transform = "perspective(700px) rotateX(0) rotateY(0) scale(1)";
    };
    wrap.addEventListener("mousemove", move);
    wrap.addEventListener("mouseleave", leave);
    return () => {
      wrap.removeEventListener("mousemove", move);
      wrap.removeEventListener("mouseleave", leave);
    };
  }, [reduceMotion]);

  /* parallax das orbs + fade do hero */
  useEffect(() => {
    if (reduceMotion) return;
    const hero = document.getElementById("hero");
    const onScroll = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      if (hero) {
        hero.style.setProperty("--par-a", `${y * 0.18}px`);
        hero.style.setProperty("--par-b", `${y * -0.12}px`);
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translateY(${y * 0.16}px)`;
        innerRef.current.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.85)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion]);

  return (
    <header className="hero" id="hero">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="orb orb-a" aria-hidden="true"></div>
      <div className="orb orb-b" aria-hidden="true"></div>
      <div className="hero-glow" aria-hidden="true"></div>

      <div className="hero-inner container" ref={innerRef}>
        <motion.p
          className="hero-prompt"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          &gt;_ ~/vinicius $ whoami
        </motion.p>

        <div className="hero-row">
          <div className="hero-copy">
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
            >
              <span className="typed">{typed}</span>
              <span className="cursor" aria-hidden="true">▍</span>
            </motion.h1>
            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
            >
              Analista de TI Jr. · <strong>infraestrutura, redes e automação com Python/IA</strong> —
              transformo alertas e chamados em diagnóstico e ação, do Zabbix ao AIOps.
            </motion.p>
            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
            >
              <a className="btn btn-solid" href="#projetos">ver projetos &gt;</a>
              <a className="btn btn-ghost" href="#contato">contato</a>
            </motion.div>
          </div>

          <motion.div
            className="hero-photo-wrap"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
          >
            <div className="hero-photo" ref={photoRef}>
              <img src="/img/profile.png" alt="Foto de Vinicius Sales Galcez" width="240" height="240" />
            </div>
            <span className="photo-ring" aria-hidden="true"></span>
            <span className="photo-badge">&lt;/&gt; open to work</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
        >
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <Counter count={s.count} suffix={s.suffix} />
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <a className="scroll-hint" href="#sobre" aria-label="Rolar para baixo"><span></span></a>
    </header>
  );
}
