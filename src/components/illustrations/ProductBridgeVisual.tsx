"use client";

import { motion } from "framer-motion";

const businessNodes = [
  { label: "Strategy", y: 70 },
  { label: "Stakeholders", y: 145 },
  { label: "Research", y: 220 },
];

const engineeringNodes = [
  { label: "Architecture", y: 70 },
  { label: "Delivery", y: 145 },
  { label: "Systems", y: 220 },
];

const VIEW_WIDTH = 460;
const NODE_WIDTH = 92;
const NODE_HEIGHT = 28;
const businessX = 16;
const engineeringX = VIEW_WIDTH - 16 - NODE_WIDTH;
const centerX = VIEW_WIDTH / 2;
const centerY = 145;

const stages = ["Discover", "Define", "Build", "Scale"];

export function ProductBridgeVisual() {
  return (
    <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-bg-secondary">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-bg-secondary" />

      <svg viewBox={`0 0 ${VIEW_WIDTH} 320`} className="relative h-full w-full" aria-hidden="true">
        {businessNodes.map((node, index) => (
          <motion.line
            key={`b-line-${node.label}`}
            x1={businessX + NODE_WIDTH}
            y1={node.y}
            x2={centerX - 36}
            y2={centerY}
            stroke="var(--color-border)"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 + index * 0.1, ease: "easeOut" }}
          />
        ))}
        {engineeringNodes.map((node, index) => (
          <motion.line
            key={`e-line-${node.label}`}
            x1={engineeringX}
            y1={node.y}
            x2={centerX + 36}
            y2={centerY}
            stroke="var(--color-border)"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 + index * 0.1, ease: "easeOut" }}
          />
        ))}

        {businessNodes.map((node, index) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
          >
            <rect
              x={businessX}
              y={node.y - NODE_HEIGHT / 2}
              width={NODE_WIDTH}
              height={NODE_HEIGHT}
              rx={6}
              fill="var(--color-bg-card)"
              stroke="var(--color-border)"
            />
            <text
              x={businessX + NODE_WIDTH / 2}
              y={node.y + 3.5}
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono)"
              fill="var(--color-text-secondary)"
            >
              {node.label}
            </text>
          </motion.g>
        ))}

        {engineeringNodes.map((node, index) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
          >
            <rect
              x={engineeringX}
              y={node.y - NODE_HEIGHT / 2}
              width={NODE_WIDTH}
              height={NODE_HEIGHT}
              rx={6}
              fill="var(--color-bg-card)"
              stroke="var(--color-border)"
            />
            <text
              x={engineeringX + NODE_WIDTH / 2}
              y={node.y + 3.5}
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono)"
              fill="var(--color-text-secondary)"
            >
              {node.label}
            </text>
          </motion.g>
        ))}

        <text
          x={businessX + NODE_WIDTH / 2}
          y={32}
          textAnchor="middle"
          fontSize="8.5"
          fontFamily="var(--font-mono)"
          fill="var(--color-text-muted)"
          letterSpacing="1"
        >
          BUSINESS
        </text>
        <text
          x={engineeringX + NODE_WIDTH / 2}
          y={32}
          textAnchor="middle"
          fontSize="8.5"
          fontFamily="var(--font-mono)"
          fill="var(--color-text-muted)"
          letterSpacing="1"
        >
          ENGINEERING
        </text>

        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.75 }}
        >
          <circle cx={centerX} cy={centerY} r={38} fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth={1.5} />
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={38}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={1}
            animate={{ r: [38, 50], opacity: [0.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
          <text x={centerX} y={centerY + 4} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--color-accent)">
            PRODUCT
          </text>
        </motion.g>

        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1 }}>
          <line x1={40} y1={275} x2={VIEW_WIDTH - 40} y2={275} stroke="var(--color-border)" strokeWidth={1} />
          {stages.map((stage, index) => {
            const x = 40 + index * ((VIEW_WIDTH - 80) / (stages.length - 1));
            const isLast = index === stages.length - 1;
            return (
              <g key={stage}>
                <circle cx={x} cy={275} r={4} fill={isLast ? "var(--color-accent)" : "var(--color-border)"} />
                <text
                  x={x}
                  y={294}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill={isLast ? "var(--color-accent)" : "var(--color-text-muted)"}
                >
                  {stage}
                </text>
              </g>
            );
          })}
        </motion.g>
      </svg>
    </div>
  );
}
