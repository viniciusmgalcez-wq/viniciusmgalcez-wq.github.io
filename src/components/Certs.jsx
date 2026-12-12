import Reveal from "./Reveal.jsx";
import { SectionTitle } from "./Sobre.jsx";

const CERTS = [
  { issuer: "Fortinet", name: "FortiGate 7.6 Operator", tag: "NSE 3 · v7.6" },
  { issuer: "Fortinet", name: "Certified Associate Cybersecurity", tag: "FCA" },
  { issuer: "Fortinet", name: "Certified Fundamentals Cybersecurity", tag: "FCF" },
  { issuer: "AWS", name: "Academy Cloud Foundations", tag: "Graduate" },
  { issuer: "Alura", name: "Prometheus, Grafana e Alertmanager", tag: "Monitoramento" },
  { issuer: "Alura", name: "Segurança de rede: firewall, WAF e SIEM", tag: "Segurança" },
  { issuer: "Alura", name: "Firewall ASA: configuração de segurança", tag: "Cisco" },
  { issuer: "Udemy", name: "FortiGate do Zero ao Avançado", tag: "NSE4" },
];

export default function Certs() {
  return (
    <section className="section" id="certs">
      <div className="container">
        <SectionTitle num="05">certificações</SectionTitle>
        <div className="certs-grid">
          {CERTS.map((c, i) => (
            <Reveal key={c.name} className="cert-card" delay={(i % 4) * 0.12}>
              <span className="cert-issuer">{c.issuer}</span>
              <h3>{c.name}</h3>
              <p>{c.tag}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
