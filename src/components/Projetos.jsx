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
  {
    title: "runbook-generator",
    repo: "https://github.com/viniciusmgalcez-wq/runbook-generator",
    desc: (
      <>
        Gera runbooks operacionais em português a partir dos arquivos reais da infra:
        envia Compose, Nginx, deploy e firewall, extrai o inventário e o LLM (OpenRouter,
        modelo gratuito) devolve <strong>Markdown com diagramas Mermaid</strong> —
        exportável em .md ou ZIP.
      </>
    ),
    stack: ["Python", "FastAPI", "React", "OpenRouter", "Mermaid"],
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
    desc: "Portal de monitoramento e acompanhamento do chão de fábrica em produção nas plantas de Bragança e São Carlos: coleta em tempo real dos teares (coletor Picanol via MQTT), dashboards e cockpit de eficiência, mapas de teares e relatórios operacionais. Integra FACT, ERP Systêxtil, SQL Server e Active Directory — mesma base de código para as duas plantas, com .NET/Kestrel como Windows Service atrás de Apache + TLS.",
    stack: [".NET 10", "React/Vite", "SQL Server", "MQTT", "Integração ERP/FACT", "Active Directory"],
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
  {
    title: "Portal Digital Twin",
    tag: "privado",
    desc: "Portal 3D de monitoramento de ativos industriais (São Carlos + Bragança Paulista) baseado em Digital Twin (ISO 23247, ISA-95), com app Expo para leitura de QR das máquinas e cenas 3D do setor.",
    stack: ["JavaScript", "3D/WebGL", "Expo", "FastAPI", "WebSocket"],
  },
  {
    title: "Sistema de Indicadores",
    tag: "privado",
    desc: "App interno de indicadores da Capricórnio: lançamento guiado de KPIs, farol automático e planos de ação — substituindo o processo antigo por uma experiência direta.",
    stack: ["Vite + Tailwind 4", "FastAPI", "Docker", "Railway"],
  },
  {
    title: "Portal Teares Cloud",
    tag: "privado",
    desc: "Portal único de chão de fábrica (SCL + BGP) na nuvem: Railway + Neon Postgres + SSO Entra ID, coletores nas plantas com saída apenas HTTPS e serviços dedicados (API, MCP, ingest, worker).",
    stack: [".NET", "PostgreSQL/Neon", "Railway", "SSO Entra ID", "MCP"],
  },
  {
    title: "Cisco Business Dashboard MCP",
    tag: "privado",
    desc: "Servidor MCP que expõe o Cisco Business Dashboard para agentes de IA: inventário, redes, dispositivos (AP/Switch/Router), hosts e eventos via API v2 do CBD.",
    stack: ["TypeScript", "MCP", "Cisco API v2"],
  },
  {
    title: "Gateway CE6364",
    tag: "privado",
    desc: "Gateway industrial em serviço systemd: coleta dados de CLP via EtherNet/IP (pycomm3), expõe API FastAPI e publica telemetria em MQTT para os painéis.",
    stack: ["Python", "pycomm3", "MQTT", "FastAPI", "systemd"],
  },
  {
    title: "capri-skills",
    tag: "privado",
    desc: "Skills e agentes pessoais para Claude Code: plugins por domínio — sistemas Capricórnio (FortiGate, Zabbix, Gestiona), orquestração de agentes, devtools, frontend, backend e pipeline 3D.",
    stack: ["JavaScript", "Claude Code", "Agent Skills", "Automação"],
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
        <SectionTitle num="05">projetos</SectionTitle>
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
