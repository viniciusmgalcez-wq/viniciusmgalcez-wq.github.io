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

const OTHERS = [
  {
    title: "Vigil365",
    tag: "privado",
    desc: "Dashboard self-hosted de segurança Microsoft 365 em tempo real: agrega alertas de Defender XDR, Entra ID Protection, Intune, Exchange e Compliance via Microsoft Graph — sem SaaS de terceiros.",
    stack: ["TypeScript", "Microsoft Graph", "Defender XDR"],
  },
  {
    title: "Gestiona (Quattrus)",
    tag: "privado",
    desc: "Gestão de KPIs e metas em árvore hierárquica, com farol automático (realizado vs. meta), planos de ação FCA e acesso hierárquico por perfil.",
    stack: ["Next.js 16", "React 19", "Prisma 6", "PostgreSQL", "NextAuth v5"],
  },
  {
    title: "Portal Teares",
    tag: "privado",
    desc: "Portal de chão de fábrica: monitoramento de teares em tempo real via MQTT Bridge, integração com ERP e dashboards de eficiência e mapas de produção.",
    stack: ["Python", "MQTT", "Integração ERP", "Dashboards"],
  },
  {
    title: "Mahlo Analytics",
    tag: "privado",
    desc: "Telemetria industrial Indústria 4.0 em tempo real (TCP, WebSocket e Modbus) com histórico, alertas, exportação e assistente de IA integrado via Ollama.",
    stack: ["Python", "WebSocket", "Modbus TCP", "Ollama", "DDD"],
  },
  {
    title: "Aruba Config Portal",
    tag: "privado",
    desc: "Gerenciamento centralizado de Access Points Aruba Instant: CRUD, configuração de rede/rádio/SSID, health check por ping e push de configuração via SSH (Netmiko).",
    stack: ["Python", "Netmiko/SSH", "Aruba API", "Docker"],
  },
  {
    title: "Zabbix Observability",
    tag: "privado",
    desc: "Automação e observabilidade com Zabbix: gestão de agentes e triggers, dashboards Grafana, geomap NOC e relatórios de indisponibilidade.",
    stack: ["Zabbix", "Grafana", "Automação", "Shell"],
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

        <Reveal as="h3" className="others-title" delay={0.1}>
          $ outros projetos
        </Reveal>
        <div className="others-grid">
          {OTHERS.map((p, i) => (
            <Reveal key={p.title} as="article" className="more-card" delay={(i % 3) * 0.12}>
              <div className="more-top">
                <span className="project-folder">&lt;/&gt;</span>
                <span className="badge-privado">{p.tag}</span>
              </div>
              <h3 className="more-title">{p.title}</h3>
              <p className="more-desc">{p.desc}</p>
              <ul className="more-stack">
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
