"use client";

import { motion } from "framer-motion";
import { personalInfo, focusAreas } from "@/data/personal";
import { cn } from "@/lib/utils";

interface TerminalLine {
  prompt?: string;
  text?: string;
  output?: string;
  accent?: boolean;
}

const lines: TerminalLine[] = [
  { prompt: "$", text: "whoami" },
  { output: personalInfo.name },
  { output: personalInfo.designation },
  { output: personalInfo.location },
  { prompt: "$", text: "cat focus.json" },
  ...focusAreas.map((area) => ({ output: `  - ${area.title}` })),
  { prompt: "$", text: "status" },
  { output: personalInfo.availability.label, accent: true },
];

export function TerminalCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-bg-secondary",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-border bg-bg-card/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          <span className="ml-2 font-mono text-[10px] text-text-muted">profile.sh</span>
        </div>

        <div className="flex-1 overflow-hidden p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
          {lines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
            >
              {"prompt" in line ? (
                <p className="text-text-secondary">
                  <span className="text-accent">{line.prompt}</span> {line.text}
                </p>
              ) : (
                <p className={line.accent ? "pl-3 text-accent" : "pl-3 text-text-primary"}>
                  {line.output}
                </p>
              )}
            </motion.div>
          ))}
          <motion.span
            className="mt-1 inline-block h-3.5 w-1.5 bg-accent"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.51, 1] }}
          />
        </div>
      </div>
    </div>
  );
}
