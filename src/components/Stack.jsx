import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";
import {
  SiPython, SiFastapi, SiDotnet, SiSqlalchemy, SiPrisma, SiPydantic, SiPytest,
  SiReact, SiNextdotjs, SiTypescript, SiVite, SiTailwindcss, SiPostgresql,
  SiOpenrouter, SiOllama, SiTelegram, SiDocker, SiGrafana, SiCisco,
  SiFortinet, SiMqtt, SiRailway,
} from "react-icons/si";

const GROUPS = [
  {
    title: "$ linguagens & backend",
    chips: [
      { name: "Python", Icon: SiPython },
      { name: "FastAPI", Icon: SiFastapi },
      { name: ".NET", Icon: SiDotnet },
      { name: "SQLAlchemy", Icon: SiSqlalchemy },
      { name: "Prisma", Icon: SiPrisma },
      { name: "Pydantic", Icon: SiPydantic },
      { name: "pytest", Icon: SiPytest },
    ],
  },
  {
    title: "$ frontend & dados",
    chips: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "Vite", Icon: SiVite },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "3D/WebGL" },
    ],
  },
  {
    title: "$ IA & automação",
    chips: [
      { name: "LLM / OpenRouter", Icon: SiOpenrouter },
      { name: "Ollama", Icon: SiOllama },
      { name: "MCP" },
      { name: "Agent Skills" },
      { name: "Telegram Bot API", Icon: SiTelegram },
    ],
  },
  {
    title: "$ redes & infra",
    chips: [
      { name: "Docker", Icon: SiDocker },
      { name: "Zabbix" },
      { name: "Grafana", Icon: SiGrafana },
      { name: "Cisco", Icon: SiCisco },
      { name: "Aruba" },
      { name: "FortiGate", Icon: SiFortinet },
      { name: "MQTT", Icon: SiMqtt },
      { name: "Modbus" },
      { name: "EtherNet/IP" },
      { name: "Railway", Icon: SiRailway },
      { name: "AWS" },
    ],
  },
];

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <SectionTitle num="07">stack</SectionTitle>
        <div className="stack-groups">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} className="stack-group" delay={i * 0.12}>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.chips.map((c) => (
                  <li key={c.name}>
                    {c.Icon && <c.Icon size={13} className="chip-icon" />}
                    {c.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
