import { useState } from "react";
import { FLOW, TOTAL } from "./saekData";

const W = 960;
const H = 520;
const TOP = 40;
const NODE_W = 14;
const GAP = 36;
const PX_PER_CASE = 2.3;
const COL_X = [0, 235, 470, 705];
const COLUMNS = ["Cases", "Case status", "Arrest", "Conviction"];

const layout = () => {
  const nodes = [];
  const links = [];
  const nextY = [TOP, TOP, TOP, TOP];
  const place = (node, depth) => {
    const h = node.value * PX_PER_CASE;
    const placed = { ...node, depth, x: COL_X[depth], y: nextY[depth], h };
    nextY[depth] += h + GAP;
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
const pct = (value) => `${((value / TOTAL) * 100).toFixed(1)}%`;

const SaekSankey = () => {
  const [tip, setTip] = useState(null);

  const show = (e, id, text) => {
    const box = e.currentTarget.ownerSVGElement.parentElement.getBoundingClientRect();
    const mark = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || mark.left + mark.width / 2;
    const y = e.clientY || mark.top + mark.height / 2;
    setTip({ id, text, x: Math.max(90, Math.min(box.width - 90, x - box.left)), y: y - box.top });
  };
  const handlers = (id, text) => ({
    tabIndex: 0,
    role: "img",
    "aria-label": text,
    onMouseMove: (e) => show(e, id, text),
    onFocus: (e) => show(e, id, text),
    onMouseLeave: () => setTip(null),
    onBlur: () => setTip(null),
  });

  return (
    <div className="saek-scroll">
      <div className="saek-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Sankey diagram of case outcomes">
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
                strokeOpacity={tip?.id === l.id ? 0.55 : 0.28}
                {...handlers(l.id, `${l.source.label} → ${l.target.label}: ${l.target.value} of ${l.source.value} cases`)}
              />
            );
          })}
          {nodes.map((n) => (
            <g key={n.id}>
              <rect
                x={n.x} y={n.y} width={NODE_W} height={n.h} rx={Math.min(3, n.h / 2)} fill={n.color}
                {...handlers(`node-${n.id}`, `${n.label}: ${n.value} cases (${pct(n.value)} of all cases)`)}
              />
              <text x={n.x + NODE_W + 8} y={n.y + n.h / 2} dominantBaseline="middle" className="saek-label">
                <tspan className="saek-value">{n.value}</tspan> {n.label}
              </text>
            </g>
          ))}
        </svg>
        {tip && <div className="saek-tip" style={{ left: tip.x, top: tip.y }}>{tip.text}</div>}
      </div>
    </div>
  );
};

export default SaekSankey;
