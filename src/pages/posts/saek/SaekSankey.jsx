import { FLOW } from "./saekData";

const W = 960;
const H = 520;
const TOP = 40;
const NODE_W = 14;
// Space between nodes in each column. The arrest column is wider so the bands
// leaving "Arrest" clear the "No arrest recorded" label.
const GAPS = [36, 36, 80, 36];
const PX_PER_CASE = 2.3;
const COL_X = [0, 235, 470, 705];
const COLUMNS = ["Evidence kits", "Case status", "Arrest", "District Attorney action"];

const layout = () => {
  const nodes = [];
  const links = [];
  const nextY = [TOP, TOP, TOP, TOP];
  const place = (node, depth) => {
    const h = node.value * PX_PER_CASE;
    const placed = { ...node, depth, x: COL_X[depth], y: nextY[depth], h };
    nextY[depth] += h + GAPS[depth];
    nodes.push(placed);
    let offset = placed.y;
    (node.children || []).forEach((child) => {
      const target = place(child, depth + 1);
      links.push({ id: child.id, source: placed, target, y0: offset + target.h / 2, y1: target.y + target.h / 2 });
      offset += target.h;
    });
    return placed;
  };
  place(FLOW, 0);
  return { nodes, links };
};

const { nodes, links } = layout();

const SaekSankey = () => {
  return (
    <div className="saek-scroll">
      <div className="saek-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sankey diagram. Of 170 evidence kits, 132 cases are inactive, 14 are open and 24 were cleared. Of the 24 cleared, 10 led to an arrest. Of the 10 arrests, 3 led to charges, 3 to a motion to revoke and 4 were discharged.">
          {COLUMNS.map((name, i) => (
            <text key={name} x={COL_X[i]} y={18} className="saek-column">{name}</text>
          ))}
          {links.map((l) => {
            const x0 = l.source.x + NODE_W + 1;
            const x1 = l.target.x - 1;
            const mid = (x0 + x1) / 2;
            return (
              <path
                key={l.id}
                className="saek-link"
                d={`M${x0},${l.y0}C${mid},${l.y0} ${mid},${l.y1} ${x1},${l.y1}`}
                stroke={l.target.color}
                strokeWidth={l.target.h}
                strokeOpacity={0.28}
              />
            );
          })}
          {nodes.map((n) => (
            <g key={n.id}>
              <rect
                x={n.x} y={n.y} width={NODE_W} height={n.h} rx={Math.min(3, n.h / 2)} fill={n.color}
              />
              <text x={n.x + NODE_W + 8} y={n.y + n.h / 2} dominantBaseline="middle" className="saek-label">
                <tspan className="saek-value">{n.value}</tspan> {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default SaekSankey;
