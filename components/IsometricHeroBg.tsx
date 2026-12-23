"use client";

import { useState, useMemo } from "react";
import { portfolioData } from "@/data/portfolio";

interface GridCoord {
  u: number;
  v: number;
}

interface PositionedNode {
  id: string;
  label: string;
  sublabel: string;
  status: string;
  stackSummary: string;
  u: number;
  v: number;
  tracePoints: GridCoord[];
  secondaryTrace?: GridCoord[];
  pulseClass: string;
  labelPosition?: "top" | "bottom";
}

const ORIGIN_X = 380;
const ORIGIN_Y = 295;
const STEP_X = 36;
const STEP_Y = 18;

// 2:1 isometric projection
function iso(u: number, v: number, z = 0) {
  return {
    x: ORIGIN_X + (u - v) * STEP_X,
    y: ORIGIN_Y + (u + v) * STEP_Y - z,
  };
}

function pointsToPath(points: GridCoord[], z = 0) {
  return points
    .map((pt, i) => {
      const { x, y } = iso(pt.u, pt.v, z);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function prismFaces(
  u: number,
  v: number,
  halfSpan: number,
  height: number,
  baseZ = 0
) {
  const topN = iso(u - halfSpan, v - halfSpan, baseZ + height);
  const topE = iso(u + halfSpan, v - halfSpan, baseZ + height);
  const topS = iso(u + halfSpan, v + halfSpan, baseZ + height);
  const topW = iso(u - halfSpan, v + halfSpan, baseZ + height);

  const botE = iso(u + halfSpan, v - halfSpan, baseZ);
  const botS = iso(u + halfSpan, v + halfSpan, baseZ);
  const botW = iso(u - halfSpan, v + halfSpan, baseZ);

  const topFace = `${topN.x},${topN.y} ${topE.x},${topE.y} ${topS.x},${topS.y} ${topW.x},${topW.y}`;
  const leftFace = `${topW.x},${topW.y} ${topS.x},${topS.y} ${botS.x},${botS.y} ${botW.x},${botW.y}`;
  const rightFace = `${topS.x},${topS.y} ${topE.x},${topE.y} ${botE.x},${botE.y} ${botS.x},${botS.y}`;
  const centerTop = iso(u, v, baseZ + height);

  return { topFace, leftFace, rightFace, centerTop };
}

const NODE_LAYOUT: Record<
  string,
  {
    u: number;
    v: number;
    tracePoints: GridCoord[];
    secondaryTrace?: GridCoord[];
    pulseClass: string;
    labelPosition?: "top" | "bottom";
  }
> = {
  "ai-ml": {
    u: -4.0,
    v: -4.0,
    tracePoints: [
      { u: 0, v: 0 },
      { u: -4.0, v: 0 },
      { u: -4.0, v: -4.0 },
    ],
    secondaryTrace: [
      { u: 0, v: 0 },
      { u: 0, v: -4.0 },
      { u: -4.0, v: -4.0 },
    ],
    pulseClass: "animate-iso-flow",
    labelPosition: "top",
  },
  frontend: {
    u: -4.6,
    v: 0.4,
    tracePoints: [
      { u: 0, v: 0 },
      { u: -4.6, v: 0 },
      { u: -4.6, v: 0.4 },
    ],
    pulseClass: "animate-iso-flow-slow",
    labelPosition: "top",
  },
  ecoroute: {
    u: 0.4,
    v: -4.6,
    tracePoints: [
      { u: 0, v: 0 },
      { u: 0, v: -4.6 },
      { u: 0.4, v: -4.6 },
    ],
    pulseClass: "animate-iso-flow-reverse",
    labelPosition: "top",
  },
  codeygen: {
    u: -0.4,
    v: 4.6,
    tracePoints: [
      { u: 0, v: 0 },
      { u: 0, v: 4.6 },
      { u: -0.4, v: 4.6 },
    ],
    pulseClass: "animate-iso-flow",
    labelPosition: "bottom",
  },
  backend: {
    u: 4.6,
    v: -0.4,
    tracePoints: [
      { u: 0, v: 0 },
      { u: 4.6, v: 0 },
      { u: 4.6, v: -0.4 },
    ],
    pulseClass: "animate-iso-flow-reverse",
    labelPosition: "bottom",
  },
  deploy: {
    u: 4.0,
    v: 4.0,
    tracePoints: [
      { u: 0, v: 0 },
      { u: 4.0, v: 0 },
      { u: 4.0, v: 4.0 },
    ],
    secondaryTrace: [
      { u: 0, v: 0 },
      { u: 0, v: 4.0 },
      { u: 4.0, v: 4.0 },
    ],
    pulseClass: "animate-iso-flow-slow",
    labelPosition: "bottom",
  },
};

const OUTER_RING_TRACES: GridCoord[][] = [
  [
    { u: -4.6, v: 0.4 },
    { u: -4.6, v: -4.0 },
    { u: -4.0, v: -4.0 },
  ],
  [
    { u: -4.0, v: -4.0 },
    { u: -4.0, v: -4.6 },
    { u: 0.4, v: -4.6 },
  ],
  [
    { u: 4.6, v: -0.4 },
    { u: 4.6, v: 4.0 },
    { u: 4.0, v: 4.0 },
  ],
  [
    { u: -0.4, v: 4.6 },
    { u: 4.0, v: 4.6 },
    { u: 4.0, v: 4.0 },
  ],
];

const BINARY_MARKERS = [
  { u: -5.4, v: -1.8, text: "0101" },
  { u: -1.6, v: -5.2, text: "SYNC" },
  { u: 3.2, v: -3.8, text: "1011" },
  { u: -3.6, v: 3.0, text: "0xE1" },
  { u: 5.0, v: 1.6, text: "200" },
  { u: 1.4, v: 5.2, text: "EDGE" },
];

export function IsometricHeroBg() {
  const [activeId, setActiveId] = useState<string>("hub");

  const nodes: PositionedNode[] = useMemo(() => {
    return portfolioData.heroSystem.nodes.map((node) => {
      const layout = NODE_LAYOUT[node.id] ?? {
        u: 2,
        v: 2,
        tracePoints: [
          { u: 0, v: 0 },
          { u: 2, v: 2 },
        ],
        pulseClass: "animate-iso-flow",
      };
      return { ...node, ...layout };
    });
  }, []);

  const gridLines = useMemo(() => {
    const lines: { d: string; major: boolean }[] = [];
    for (let i = -7; i <= 7; i++) {
      lines.push({
        d: pointsToPath([
          { u: i, v: -7 },
          { u: i, v: 7 },
        ]),
        major: i % 2 === 0,
      });
      lines.push({
        d: pointsToPath([
          { u: -7, v: i },
          { u: 7, v: i },
        ]),
        major: i % 2 === 0,
      });
    }
    return lines;
  }, []);

  const activeNode = useMemo(() => {
    if (activeId === "hub") return portfolioData.heroSystem.hub;
    return (
      portfolioData.heroSystem.nodes.find((n) => n.id === activeId) ??
      portfolioData.heroSystem.hub
    );
  }, [activeId]);

  const hubBase = prismFaces(0, 0, 1.55, 14, 0);
  const hubCore = prismFaces(0, 0, 1.15, 22, 16);

  // Depth-sort nodes back-to-front around the center hub (u + v === 0)
  const backNodes = useMemo(
    () =>
      nodes
        .filter((n) => n.u + n.v < 0)
        .sort((a, b) => a.u + a.v - (b.u + b.v)),
    [nodes]
  );
  const frontNodes = useMemo(
    () =>
      nodes
        .filter((n) => n.u + n.v >= 0)
        .sort((a, b) => a.u + a.v - (b.u + b.v)),
    [nodes]
  );

  const renderNode = (node: PositionedNode) => {
    const isActive = activeId === node.id;
    const prism = prismFaces(node.u, node.v, 0.92, 16, 4);
    const shadow = prismFaces(node.u, node.v, 0.96, 0, 0);
    const labelY =
      node.labelPosition === "bottom"
        ? prism.centerTop.y + 74
        : prism.centerTop.y - 36;

    return (
      <g
        key={node.id}
        role="button"
        tabIndex={0}
        aria-label={`${node.label} (${node.sublabel}): ${node.stackSummary}`}
        onMouseEnter={() => setActiveId(node.id)}
        onFocus={() => setActiveId(node.id)}
        onClick={() => setActiveId(node.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveId(node.id);
          }
        }}
        className="cursor-pointer outline-none"
      >
        <polygon
          points={shadow.topFace}
          fill={isActive ? "rgba(225,29,72,0.22)" : "rgba(0,0,0,0.65)"}
          stroke={isActive ? "rgba(225,29,72,0.6)" : "rgba(255,255,255,0.06)"}
          strokeWidth={1}
        />

        <g
          style={{
            transform: isActive ? "translateY(-6px)" : "translateY(0px)",
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <polygon
            points={prism.leftFace}
            fill={isActive ? "#1F0D13" : "#111111"}
            stroke={isActive ? "#9F1239" : "#262626"}
            strokeWidth={1}
          />
          <polygon
            points={prism.rightFace}
            fill={isActive ? "#14080C" : "#0C0C0C"}
            stroke={isActive ? "#9F1239" : "#222222"}
            strokeWidth={1}
          />
          <polygon
            points={prism.topFace}
            fill={isActive ? "url(#nodeActiveGrad)" : "url(#nodeTopGrad)"}
            stroke={isActive ? "#E11D48" : "#323232"}
            strokeWidth={isActive ? 1.5 : 1}
          />

          <circle
            cx={prism.centerTop.x}
            cy={prism.centerTop.y}
            r={isActive ? 4 : 3}
            fill="#E11D48"
            filter="url(#crimsonGlow)"
            className="animate-iso-beacon"
          />

          <g transform={`translate(${prism.centerTop.x}, ${labelY})`}>
            <rect
              x={-68}
              y={-20}
              width={136}
              height={36}
              rx={6}
              fill="#0D0D0D"
              fillOpacity={0.94}
              stroke={isActive ? "#E11D48" : "#262626"}
              strokeWidth={isActive ? 1.25 : 1}
            />
            <rect
              x={-68}
              y={-20}
              width={3}
              height={36}
              rx={1.5}
              fill={isActive ? "#E11D48" : "#9F1239"}
            />
            <text
              x={0}
              y={-4}
              textAnchor="middle"
              className="fill-[#F5F5F5] font-mono text-[10.5px] font-semibold tracking-[0.06em]"
            >
              {node.label}
            </text>
            <text
              x={0}
              y={10}
              textAnchor="middle"
              className="fill-[#A3A3A3] font-mono text-[9.5px]"
            >
              {node.sublabel}
            </text>
          </g>
        </g>
      </g>
    );
  };

  return (
    <div
      className="relative select-none"
      onMouseLeave={() => setActiveId("hub")}
      aria-label="Interactive isometric system architecture diagram representing M Yoharudran Atsilia's technology ecosystem"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E11D48]/14 blur-[90px]"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 760 590"
        className="h-auto w-full overflow-visible"
        role="img"
      >
        <defs>
          <radialGradient id="isoFloorFade" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <mask id="isoGridMask">
            <rect width="760" height="590" fill="url(#isoFloorFade)" />
          </mask>

          <linearGradient id="hubTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#261017" />
            <stop offset="50%" stopColor="#191014" />
            <stop offset="100%" stopColor="#120B0E" />
          </linearGradient>

          <linearGradient id="nodeTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1E1E" />
            <stop offset="100%" stopColor="#121212" />
          </linearGradient>

          <linearGradient id="nodeActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2D1219" />
            <stop offset="100%" stopColor="#160C0F" />
          </linearGradient>

          <filter id="crimsonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g mask="url(#isoGridMask)">
          {gridLines.map((line, idx) => (
            <path
              key={idx}
              d={line.d}
              fill="none"
              stroke={line.major ? "#2A2A2A" : "#1C1C1C"}
              strokeWidth={line.major ? 1 : 0.75}
            />
          ))}

          {OUTER_RING_TRACES.map((trace, i) => {
            const pathD = pointsToPath(trace);
            return (
              <g key={`outer-${i}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke="#2B1A1F"
                  strokeWidth={1.1}
                  strokeDasharray="3 5"
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke="#9F1239"
                  strokeWidth={1.3}
                  strokeLinecap="round"
                  className="animate-iso-flow-slow"
                  opacity={0.75}
                />
              </g>
            );
          })}

          {BINARY_MARKERS.map((m, i) => {
            const pos = iso(m.u, m.v, 2);
            return (
              <text
                key={`bin-${i}`}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                className="fill-[#525252] font-mono text-[9px] tracking-[0.2em]"
              >
                {m.text}
              </text>
            );
          })}
        </g>

        <g>
          {nodes.map((node) => {
            const isHighlighted = activeId === node.id || activeId === "hub";
            const primaryD = pointsToPath(node.tracePoints, 2);
            const secondaryD = node.secondaryTrace
              ? pointsToPath(node.secondaryTrace, 2)
              : null;

            return (
              <g key={`trace-${node.id}`}>
                <path
                  d={primaryD}
                  fill="none"
                  stroke={activeId === node.id ? "#E11D48" : "#3A1822"}
                  strokeWidth={activeId === node.id ? 2 : 1.35}
                  opacity={isHighlighted ? 0.9 : 0.35}
                  className="transition-all duration-300"
                />
                <path
                  d={primaryD}
                  fill="none"
                  stroke={activeId === node.id ? "#F43F5E" : "#E11D48"}
                  strokeWidth={activeId === node.id ? 2.5 : 1.8}
                  strokeLinecap="round"
                  filter="url(#crimsonGlow)"
                  className={node.pulseClass}
                  opacity={isHighlighted ? 0.95 : 0.3}
                />

                {secondaryD && (
                  <>
                    <path
                      d={secondaryD}
                      fill="none"
                      stroke={activeId === node.id ? "#9F1239" : "#28141A"}
                      strokeWidth={1.1}
                      opacity={isHighlighted ? 0.8 : 0.28}
                    />
                    <path
                      d={secondaryD}
                      fill="none"
                      stroke="#E11D48"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      className="animate-iso-flow-reverse"
                      opacity={isHighlighted ? 0.8 : 0.2}
                    />
                  </>
                )}
              </g>
            );
          })}
        </g>

        {backNodes.map(renderNode)}

        <g
          role="button"
          tabIndex={0}
          aria-label={`${portfolioData.heroSystem.hub.label} — ${portfolioData.heroSystem.hub.sublabel}`}
          onMouseEnter={() => setActiveId("hub")}
          onFocus={() => setActiveId("hub")}
          onClick={() => setActiveId("hub")}
          className="cursor-pointer outline-none"
        >
          <polygon
            points={hubBase.leftFace}
            fill="#17090E"
            stroke="#9F1239"
            strokeWidth={1}
          />
          <polygon
            points={hubBase.rightFace}
            fill="#0F0609"
            stroke="#7F1D1D"
            strokeWidth={1}
          />
          <polygon
            points={hubBase.topFace}
            fill="#140B0E"
            stroke="#E11D48"
            strokeWidth={1.2}
            strokeOpacity={0.65}
          />

          <g className="animate-iso-float">
            <polygon
              points={hubCore.leftFace}
              fill="#270D15"
              stroke="#E11D48"
              strokeWidth={1.25}
            />
            <polygon
              points={hubCore.rightFace}
              fill="#19080E"
              stroke="#9F1239"
              strokeWidth={1.25}
            />
            <polygon
              points={hubCore.topFace}
              fill="url(#hubTopGrad)"
              stroke="#F43F5E"
              strokeWidth={1.75}
              filter="url(#crimsonGlow)"
            />

            <polygon
              points={prismFaces(0, 0, 0.56, 0, 38).topFace}
              fill="rgba(225, 29, 72, 0.16)"
              stroke="#E11D48"
              strokeWidth={1.25}
            />
            <circle
              cx={hubCore.centerTop.x}
              cy={hubCore.centerTop.y}
              r={4.5}
              fill="#F43F5E"
              filter="url(#crimsonGlow)"
              className="animate-iso-beacon"
            />

            <g
              transform={`translate(${hubCore.centerTop.x}, ${hubCore.centerTop.y - 42})`}
            >
              <rect
                x={-84}
                y={-22}
                width={168}
                height={42}
                rx={7}
                fill="#0A0A0A"
                fillOpacity={0.96}
                stroke="#E11D48"
                strokeWidth={1.5}
              />
              <text
                x={0}
                y={-4}
                textAnchor="middle"
                className="fill-[#F5F5F5] font-mono text-[12px] font-bold tracking-[0.12em]"
              >
                {portfolioData.heroSystem.hub.label}
              </text>
              <text
                x={0}
                y={12}
                textAnchor="middle"
                className="fill-[#F43F5E] font-mono text-[9.5px] font-medium tracking-[0.04em]"
              >
                {portfolioData.heroSystem.hub.sublabel}
              </text>
            </g>
          </g>
        </g>

        {frontNodes.map(renderNode)}
      </svg>

      <div className="mt-2 hidden items-center justify-between gap-3 rounded-lg border border-[#262626] bg-[#141414]/90 px-4 py-2.5 font-mono text-[11px] backdrop-blur-sm sm:flex">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#E11D48]" />
          <span className="shrink-0 font-semibold text-[#F5F5F5]">
            {activeNode.label}
          </span>
          <span className="text-[#525252]">/</span>
          <span className="truncate text-[#A3A3A3]">{activeNode.stackSummary}</span>
        </div>
        <span className="shrink-0 rounded border border-[#E11D48]/35 bg-[#E11D48]/10 px-2 py-0.5 text-[10px] tracking-wider text-[#F43F5E]">
          {activeNode.status}
        </span>
      </div>
    </div>
  );
}
