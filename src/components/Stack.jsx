import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";

const GROUPS = [
  { title: "$ linguagens & backend", chips: ["Python", "FastAPI", ".NET", "SQLAlchemy", "Prisma", "Pydantic", "pytest"] },
  { title: "$ frontend & dados", chips: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL", "3D/WebGL"] },
  { title: "$ IA & automação", chips: ["LLM / OpenRouter", "Ollama", "MCP", "Agent Skills", "Structured Outputs", "Telegram Bot API"] },
  { title: "$ redes & infra", chips: ["Docker", "Zabbix", "Grafana", "Cisco", "Aruba", "FortiGate", "MQTT", "Modbus", "EtherNet/IP", "Railway", "AWS"] },
];

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <SectionTitle num="06">stack</SectionTitle>
        <div className="stack-groups">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} className="stack-group" delay={i * 0.12}>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.chips.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
