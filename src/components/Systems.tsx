import { useState } from "react";
import { voiceStages } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./Systems.css";

function Signal({ stage }: { stage: number }) {
  return (
    <svg className="signal" viewBox="0 0 800 180" aria-hidden="true">
      <g strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 160 }, (_, i) => {
          const t = i % 40;
          const phase = Math.floor(i / 40);
          const amplitude = [
            58 * Math.sin(t * .45) ** 2 * Math.sin(t * .08),
            t % 8 < 6 ? 32 : 2,
            12 + (t * 73 % 40),
            t % 10 < 8 ? 45 - Math.floor(t / 10) * 8 : 2,
          ][phase];
          return <path key={i} opacity={phase === stage ? 1 : .28}
            style={{ transitionDelay: phase === stage ? `${t * 3}ms` : "0ms" }}
            stroke={`hsl(${263 - i * .46} 96% 72%)`}
            d={`M${i * 5 + 1} ${88 - amplitude} v${amplitude * 2 + 4}`} />;
        })}
      </g>
    </svg>
  );
}

export default function Systems() {
  const [stage, setStage] = useState(0);
  const selected = voiceStages[stage];
  return (
    <section className="section" id="systems">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">AI &amp; systems engineering</div>
          <h2>Built to scale.</h2>
          <p className="systems-caption">Explore a clinical transcription workflow, from the first sound to a structured note.</p>
        </Reveal>
        <div className="pipeline">
          <Signal stage={stage} />
          <div className="stage-options" role="group" aria-label="Workflow stage">
            {voiceStages.map(({ title }, index) =>
              <button key={title} aria-pressed={index === stage} aria-controls="stage-detail" onClick={() => setStage(index)}>
                <span>0{index + 1}</span> {title}
              </button>
            )}
          </div>
          <div id="stage-detail" aria-live="polite" aria-atomic="true">
            <div key={selected.title}>
              <strong>{selected.tool}</strong>
              <p>{selected.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
