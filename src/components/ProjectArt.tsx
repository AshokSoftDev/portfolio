import type { ProjectItem } from "../data/portfolioData";

function VoiceBars() {
  return Array.from({ length: 51 }, (_, i) => {
    const t = i - 25;
    const height = 14 + Math.exp(-t * t / 186) * (130 + 100 * Math.cos(t * .71));
    return <rect key={i} x={97 + i * 8} y={225 - height / 2} width="6" height={height} rx="3" />;
  });
}

function Routes() {
  return Array.from({ length: 50 }, (_, i) =>
    <path key={i} strokeWidth={i % 6 ? .7 : 2.5}
      d={`M-10 ${100 + i * 5} C215 ${90 + 5 * i}, 130 ${366 - i * 6}, 300 225 S430 ${50 + i * 7},610 ${350 - i * 5}`} />
  );
}

function Records() {
  return Array.from({ length: 5 }, (_, i) =>
    <g key={i} transform={`translate(300 ${301 - i * 39}) scale(1 .48) rotate(45)`}>
      <rect x="-128" y="-128" width="256" height="256" rx="20" fill="#0a0b28" fillOpacity=".82" strokeWidth="2" />
      <rect x="-126" y="-126" width="252" height="252" rx="20" strokeWidth="4" opacity=".26" />
      {i === 4 && <g strokeWidth="3" strokeLinecap="round">
        <path fill="none" d="M-90 -44 H-46 L-37 -61 L-27 -16 L-9 -92 L6 -32 L15 -58 L22 -44 H90" />
        <path opacity=".6" d="M-90 16 H90 M-90 41 H90 M-90 66 H40" />
      </g>}
    </g>
  );
}

export default function ProjectArt({ id }: { id: ProjectItem["id"] }) {
  const Art = { primetalk: VoiceBars, primevoice: Routes, scribe4me: Records }[id];
  return (
    <svg className="project-art" viewBox="0 0 600 450">
      <defs>
        <linearGradient id={`tone-${id}`} x2={id === "primetalk" ? 0 : 1} y2="1">
          <stop stopColor="#48bfff" />
          <stop offset=".37" stopColor="#aaeaff" />
          <stop offset=".54" stopColor="#946afe" />
          <stop offset="1" stopColor="#4c1ccb" />
        </linearGradient>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r=".8" fill="#bdc6ff" opacity=".34" />
        </pattern>
        <g id={`art-${id}`} fill={id === "primetalk" ? `url(#tone-${id})` : "none"} stroke={`url(#tone-${id})`}>
          <Art />
        </g>
      </defs>
      <rect width="600" height="450" fill={`url(#grid-${id})`} />
      <use href={`#art-${id}`} style={{ filter: "blur(14px)", opacity: .65 }} />
      <use href={`#art-${id}`} />
    </svg>
  );
}
