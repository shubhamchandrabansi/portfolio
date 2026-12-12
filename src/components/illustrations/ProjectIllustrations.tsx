const C = {
  bg: "var(--color-bg)",
  bgCard: "var(--color-bg-card)",
  border: "var(--color-border)",
  accent: "var(--color-accent)",
  text: "var(--color-text-secondary)",
  muted: "var(--color-text-muted)",
};

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

const platforms = ["Meta", "Google", "TikTok", "Snap", "News", "Smart"];

export function BackendEngineIllustration() {
  return (
    <Wrap>
      {platforms.map((label, i) => {
        const x = 40 + i * 58;
        return (
          <g key={label}>
            <line x1={x} y1={34} x2={200} y2={150} stroke={C.border} strokeWidth={1} />
            <rect x={x - 24} y={16} width={48} height={22} rx={5} fill={C.bgCard} stroke={C.border} />
            <text x={x} y={30} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={C.text}>
              {label}
            </text>
          </g>
        );
      })}
      <circle cx={200} cy={150} r={38} fill={C.bg} stroke={C.accent} strokeWidth={1.5} />
      <text x={200} y={146} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={C.accent}>
        BACKEND
      </text>
      <text x={200} y={160} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={C.muted}>
        5 min sync
      </text>
      <rect x={110} y={204} width={80} height={24} rx={12} fill={C.bgCard} stroke={C.border} />
      <text x={150} y={220} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={C.text}>
        3,000+ accounts
      </text>
      <rect x={210} y={204} width={82} height={24} rx={12} fill={C.bgCard} stroke={C.border} />
      <text x={251} y={220} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={C.text}>
        60,000+ campaigns
      </text>
    </Wrap>
  );
}

export function CrmPlatformIllustration() {
  const rows = [
    { label: "Account Inventory", value: "Active" },
    { label: "Page / Pixel Assets", value: "Synced" },
    { label: "Asset Requests", value: "3 open" },
    { label: "Cost Audit", value: "On track" },
  ];
  return (
    <Wrap>
      <rect x={24} y={24} width={100} height={200} rx={8} fill={C.bgCard} stroke={C.border} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={38} y={48 + i * 32} width={72} height={10} rx={3} fill={i === 1 ? C.accent : C.border} opacity={i === 1 ? 0.8 : 0.6} />
      ))}
      <rect x={140} y={24} width={236} height={200} rx={8} fill={C.bg} stroke={C.border} />
      {rows.map((row, i) => (
        <g key={row.label}>
          <line x1={140} y1={70 + i * 42} x2={376} y2={70 + i * 42} stroke={C.border} strokeWidth={1} />
          <text x={158} y={62 + i * 42} fontSize="9" fontFamily="var(--font-mono)" fill={C.text}>
            {row.label}
          </text>
          <rect x={312} y={48 + i * 42} width={52} height={18} rx={9} fill={C.bgCard} stroke={C.border} />
          <text x={338} y={61 + i * 42} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={C.accent}>
            {row.value}
          </text>
        </g>
      ))}
    </Wrap>
  );
}

export function AutomationPipelineIllustration() {
  const steps = ["Domain", "DNS", "CDN", "Deploy"];
  return (
    <Wrap>
      <text x={200} y={40} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={C.muted}>
        ~1 hour → 5 minutes
      </text>
      {steps.map((step, i) => {
        const x = 60 + i * 95;
        return (
          <g key={step}>
            {i < steps.length - 1 && (
              <line x1={x + 36} y1={120} x2={x + 60} y2={120} stroke={C.accent} strokeWidth={1.5} markerEnd="url(#arrow)" />
            )}
            <rect x={x - 36} y={96} width={72} height={48} rx={8} fill={C.bgCard} stroke={C.border} />
            <text x={x} y={124} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={C.text}>
              {step}
            </text>
          </g>
        );
      })}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={C.accent} />
        </marker>
      </defs>
      <rect x={110} y={180} width={180} height={28} rx={14} fill={C.bg} stroke={C.accent} strokeWidth={1} />
      <text x={200} y={198} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill={C.accent}>
        AWS · Route53 · CloudFront
      </text>
    </Wrap>
  );
}

export function AiCampaignIllustration() {
  const bars = [40, 70, 50, 90, 65, 100, 80];
  return (
    <Wrap>
      <g>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={40 + i * 24}
            y={170 - h}
            width={14}
            height={h}
            rx={3}
            fill={i === 5 ? C.accent : C.border}
            opacity={i === 5 ? 0.9 : 0.7}
          />
        ))}
        <line x1={32} y1={170} x2={248} y2={170} stroke={C.border} strokeWidth={1} />
      </g>
      <g>
        <circle cx={310} cy={90} r={34} fill={C.bg} stroke={C.accent} strokeWidth={1.5} />
        <text x={310} y={86} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={C.accent}>
          AI
        </text>
        <text x={310} y={99} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill={C.muted}>
          analysis
        </text>
        <line x1={278} y1={110} x2={248} y2={140} stroke={C.border} strokeWidth={1} />
      </g>
      <rect x={40} y={196} width={100} height={22} rx={11} fill={C.bgCard} stroke={C.border} />
      <text x={90} y={211} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={C.text}>
        Media.net + Meta
      </text>
      <rect x={260} y={196} width={100} height={22} rx={11} fill={C.bgCard} stroke={C.border} />
      <text x={310} y={211} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={C.text}>
        Auto budget shift
      </text>
    </Wrap>
  );
}

export const projectIllustrations: Record<string, () => React.ReactElement> = {
  "all-platform-backend-engine": BackendEngineIllustration,
  "crm-asset-management-platform": CrmPlatformIllustration,
  "atom-domain-deployment-automation": AutomationPipelineIllustration,
  "media-net-campaign-platform": AiCampaignIllustration,
};
