import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";

const PROJECTS = [
  {
    title: "aiops-telegram",
    repo: "https://github.com/viniciusmgalcez-wq/aiops-telegram",
    desc: (
      <>
        Bot de diagnóstico de incidentes (AIOps no Telegram). Um alerta genérico vira{" "}
        <strong>logs → LLM → causa, impacto e comandos</strong> direto no celular.
        Webhook universal para uptime-kuma, Zabbix e qualquer fonte, com agente de
        operações via Agent SDK.
      </>
    ),
    stack: ["Python 3.12", "FastAPI", "OpenRouter", "Telegram API", "Docker", "pytest"],
  },
  {
    title: "helpdesk-inteligente",
    repo: "https://github.com/viniciusmgalcez-wq/helpdesk-inteligente",
    desc: (
      <>
        Triagem e roteamento automático de chamados com IA. Texto livre vira{" "}
        <strong>urgência, categoria e solução sugerida</strong> via Structured Outputs
        (JSON Schema <em>strict</em>) — muitos chamados nem precisam virar ticket.
        Painel React com filtros, API autenticada e modo demo sem chave de LLM.
      </>
    ),
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy 2", "React", "TypeScript", "Tailwind", "Nemotron LLM"],
  },
];

export default function Projetos() {
  const spotlight = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="section" id="projetos">
      <div className="container">
        <SectionTitle num="04">projetos</SectionTitle>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} as="article" className="project-card" delay={i * 0.12} onMouseMove={spotlight}>
              <div className="project-top">
                <span className="project-folder">&lt;/&gt;</span>
                <div className="project-links">
                  <a href={p.repo} target="_blank" rel="noopener" aria-label={`Repositório ${p.title}`}>
                    repo ↗
                  </a>
                </div>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <ul className="project-stack">
                {p.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="projects-more">
          mais em <a href="https://github.com/viniciusmgalcez-wq" target="_blank" rel="noopener">github.com/viniciusmgalcez-wq ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
