const ITEMS = [
  "Python", "FastAPI", "Docker", "Zabbix", "Grafana", "PostgreSQL",
  "React", "TypeScript", "Fortinet", "Cisco", "Aruba", "AWS", "LLM/OpenRouter",
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i}>{item} ·</span>
        ))}
      </div>
    </div>
  );
}
