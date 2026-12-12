import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";

export function Contato() {
  return (
    <section className="section section-contact" id="contato">
      <div className="container center">
        <SectionTitle num="07">contato</SectionTitle>
        <Reveal as="p" className="contact-lead">
          Aberto a oportunidades em <strong>desenvolvimento de sistemas, automação e IA</strong>.
        </Reveal>
        <Reveal className="contact-links" delay={0.12}>
          <a className="btn btn-solid" href="https://www.linkedin.com/in/vin%C3%ADcius-sales-galcez/" target="_blank" rel="noopener">linkedin ↗</a>
          <a className="btn btn-ghost" href="https://github.com/viniciusmgalcez-wq" target="_blank" rel="noopener">github ↗</a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>~/$ {new Date().getFullYear()} — Vinicius Sales Galcez · React + Vite + framer-motion</p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`back-top${show ? " show" : ""}`}
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ref.current || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("cursor-active");
    let gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    let tx = gx, ty = gy, raf;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      ref.current.style.transform = `translate(${gx - 170}px, ${gy - 170}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.body.classList.remove("cursor-active");
    };
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden="true"></div>;
}
