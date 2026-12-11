import { Icon } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';

export type CalmRepairResilienceProps = {
  stages: { title: string; body: string }[];
  note: string;
  setback?: { title: string; body: string };
  hasCta?: boolean;
};

/* Capacity over the programme: rises slowly while calming, faster while repairing, dips once
   (the planned setback) and keeps building through resilience. One point per fortnightly review. */
const PTS: [number, number][] = [
  [24, 236],
  [96, 230],
  [172, 221],
  [252, 208],
  [333, 192],
  [400, 172],
  [466, 150],
  [533, 128],
  [592, 156],
  [652, 126],
  [720, 104],
  [790, 88],
  [860, 74],
  [930, 62],
  [982, 54],
];
const DIP = 8;

function smooth(p: [number, number][]) {
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}
const LINE = smooth(PTS);

/** The three coaching stages as one recovery curve, with the setbacks card laid over it */
export function CalmRepairResilience({ stages, note, setback, hasCta }: CalmRepairResilienceProps) {
  return (
    <div className="crr">
      <div className="crr-top">
        <p className="crr-note">
          <span className="crr-dot" aria-hidden="true" />
          {note}
        </p>
      </div>
      <div className="crr-chart">
        <div className="crr-plot">
          <svg viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="crrArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#169d69" stopOpacity=".22" />
                <stop offset="1" stopColor="#169d69" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect className="band" x="333" y="0" width="334" height="280" />
            <line className="div" x1="333" y1="0" x2="333" y2="280" />
            <line className="div" x1="667" y1="0" x2="667" y2="280" />
            <path className="area" d={`${LINE} L982 280 L24 280 Z`} />
            <path className="line" d={LINE} />
          </svg>
          {PTS.map(([x, y], i) => (
            <span
              key={x}
              className={i === DIP ? 'crr-pt dip' : 'crr-pt'}
              style={{ left: `${x / 10}%`, top: `${(y / 280) * 100}%` }}
              aria-hidden="true"
            />
          ))}
          <span
            className="crr-dip-tag"
            style={{ left: `${PTS[DIP][0] / 10}%`, top: `${(PTS[DIP][1] / 280) * 100}%` }}
            aria-hidden="true"
          >
            Step back, then rebuild
          </span>
        </div>
      </div>
      <ol className="crr-stages">
        {stages.map((s, i) => (
          <li key={s.title}>
            <span className="crr-n">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      {setback && (
        <div className="crr-banner">
          <span className="crr-setback-ic">
            <Icon name="i-arrows-clockwise" className="pi" />
          </span>
          <div>
            <h3>{setback.title}</h3>
            <p>{setback.body}</p>
          </div>
          {hasCta && (
            <SiteButton href="/request-coaching" variant="pill">
              Request Coaching <Icon name="arrow" />
            </SiteButton>
          )}
        </div>
      )}
    </div>
  );
}
