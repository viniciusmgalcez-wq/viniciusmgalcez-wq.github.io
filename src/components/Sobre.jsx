import Reveal from "./Reveal.jsx";

export function SectionTitle({ num, children }) {
  return (
    <Reveal as="h2" className="section-title">
      <span className="section-num">{num}</span> {children}
    </Reveal>
  );
}

export function Sobre() {
  return (
    <section className="section" id="sobre">
      <div className="container">
        <SectionTitle num="02">sobre</SectionTitle>
        <div className="sobre-grid">
          <Reveal className="sobre-text" as="div">
            <p>
              Sou <strong>Vinicius Sales Galcez</strong>, Analista de TI Júnior na{" "}
              <strong>Capricórnio Têxtil</strong>, cuidando de infraestrutura e redes —
              LAN/WAN, firewalls (Cisco, Aruba, FortiGate) e monitoramento de ambientes
              críticos com <strong>Zabbix</strong>.
            </p>
            <p>
              Fora do expediente, construo soluções que ligam{" "}
              <em>monitoramento → IA → ação</em>: bots que diagnosticam incidentes lendo
              logs com LLMs e triadores de chamados com Structured Outputs.
            </p>
            <p>
              Cursando <strong>Redes de Computadores</strong> na Universidade Anhembi
              Morumbi, técnico pelo SENAI, com certificações Fortinet e AWS — e um
              compromisso contínuo de levar a operação de TI para o{" "}
              <strong>AIOps</strong>.
            </p>
          </Reveal>
          <Reveal className="sobre-card" as="aside" delay={0.12}>
            <div className="card-head">
              <span className="dot"></span><span className="dot"></span><span className="dot"></span>
              <span className="card-title">perfil.py</span>
            </div>
            <pre className="code-block"><code><span className="c-key">class</span> <span className="c-name">Vinicius</span>{"\n"}
    <span className="c-attr">cargo</span> = <span className="c-str">"Analista de TI Jr."</span>{"\n"}
    <span className="c-attr">foco</span>  = [<span className="c-str">"redes"</span>, <span className="c-str">"automação"</span>, <span className="c-str">"IA"</span>]{"\n"}
    <span className="c-attr">stack</span> = <span className="c-str">"Python · FastAPI · Docker"</span>{"\n"}
    <span className="c-attr">ops</span>   = <span className="c-str">"Zabbix → AIOps"</span>{"\n"}
{"\n"}
    <span className="c-key">def</span> <span className="c-fn">diagnosticar</span>(self, alerta):{"\n"}
        logs = self.coletar(alerta){"\n"}
        <span className="c-key">return</span> llm.analisar(logs)  <span className="c-cm"># causa + ação</span></code></pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
