import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";

const TIMELINE = [
  {
    date: "jun. 2026 — momento",
    role: "Analista de TI Júnior",
    org: "Capricórnio Têxtil · Bragança Paulista, SP",
    desc: "Infraestrutura e redes: LAN/WAN, firewalls e monitoramento de produção com Zabbix. Automação com Python e IA aplicada a operações.",
    dir: "right",
    highlight: {
      badge: "★ destaque — projeto Orion · Ockham AI",
      title: "Capitão técnico — sistema interno de indicadores",
      text: "Liderei o desenvolvimento de um sistema interno de indicadores para viabilizar custos e tempo dos usuários. O sistema antigo era difícil de utilizar: os lançamentos consumiam muito tempo das equipes e exigiam um curso de integração para alguém conseguir lançar indicadores. No Orion, o lançamento ficou direto e guiado — menos tempo de tarefa, menos custo operacional.",
    },
  },
  {
    date: "ago. 2024 — jun. 2026",
    role: "Assistente de TI",
    org: "Capricórnio Têxtil",
    desc: "Suporte técnico e infraestrutura: atendimento, manutenção de estações e suporte ao ambiente de rede.",
    dir: "left",
  },
  {
    date: "ago. 2023 — ago. 2024",
    role: "Aprendiz de TI",
    org: "Capricórnio Têxtil",
    desc: "Infraestrutura e administração do Office 365 — primeiro contato com o dia a dia de TI corporativo.",
    dir: "right",
  },
  {
    date: "nov. 2022 — jun. 2023",
    role: "Aprendiz",
    org: "Grammer do Brasil · Atibaia, SP",
    desc: "Documentação de manutenções, registro de inspeções e reparos, e apoio em relatórios de histórico de equipamentos.",
    dir: "left",
  },
];

export default function Trajetoria() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });
  const fill = useScrollFill(scrollYProgress);

  return (
    <section className="section" id="trajetoria">
      <div className="container">
        <SectionTitle num="04">trajetória</SectionTitle>
        <div className="timeline" ref={ref}>
          <span className="timeline-line" aria-hidden="true">
            <motion.span
              id="timeline-fill"
              style={{ height: fill }}
            ></motion.span>
          </span>
          {TIMELINE.map((t, i) => (
            <Reveal
              key={i}
              as="article"
              className="t-item"
              direction={t.dir === "left" ? "left" : "right"}
              delay={i % 2 ? 0.12 : 0}
            >
              <div className="t-dot" aria-hidden="true"></div>
              <p className="t-date">{t.date}</p>
              <h3 className="t-role">{t.role}</h3>
              <p className="t-org">{t.org}</p>
              <p className="t-desc">{t.desc}</p>
              {t.highlight && (
                <Reveal as="div" className="t-highlight" delay={0.15}>
                  <span className="t-highlight-badge">{t.highlight.badge}</span>
                  <h4 className="t-highlight-title">{t.highlight.title}</h4>
                  <p className="t-highlight-text">{t.highlight.text}</p>
                </Reveal>
              )}
            </Reveal>
          ))}
        </div>

        <div className="edu-grid">
          <Reveal className="edu-card" as="div">
            <h3>$ graduação</h3>
            <p><strong>Redes de Computadores</strong> — Universidade Anhembi Morumbi (2023–2026)</p>
          </Reveal>
          <Reveal className="edu-card" as="div" delay={0.12}>
            <h3>$ técnico</h3>
            <p><strong>Redes de Computadores</strong> — SENAI São Paulo (2022–2023)</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* hook auxiliar: converte scrollYProgress em height % */
function useScrollFill(progress) {
  return useTransform(progress, [0, 1], ["0%", "100%"]);
}
