import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "all-platform-backend-engine",
    name: "All-Platform Backend Engine",
    category: "Data Engineering / API Integration / Platform Engineering",
    description:
      "Unified advertising data infrastructure connecting multiple advertising platforms into a centralized backend.",
    featured: true,
    featuredOrder: 1,
    keyAchievements: [
      "Six advertising platform integrations.",
      "3,000+ advertising accounts.",
      "60,000+ campaigns.",
      "Data synchronization every five minutes.",
    ],
    technology: ["APIs", "Backend Engineering", "Data Integration", "Meta API", "Google Ads API", "TikTok Ads API"],
    impact: "Syncs data every 5 minutes across 3,000+ accounts",
    metrics: [
      { label: "Platforms Integrated", value: "6" },
      { label: "Ad Accounts", value: "3,000+" },
      { label: "Campaigns Covered", value: "60,000+" },
      { label: "Sync Interval", value: "5 min" },
    ],
    image: {
      src: null,
      alt: "All-Platform Backend Engine architecture diagram",
    },
    caseStudy: {
      overview:
        "A centralized backend that unifies advertising data from six major ad platforms into a single, queryable source of truth for the business.",
      businessProblem:
        "Advertising operations spanned six disconnected platforms (Meta, Google, TikTok, Snapchat, NewsBreak and SmartNews), each with its own API, data model and rate limits. Reporting, optimization and auditing required manually reconciling data across platforms, which did not scale as account volume grew into the thousands.",
      roleAndOwnership:
        "Architected and led delivery of the backend as Tech Lead, defining the data model, sync strategy and integration pattern used across all six platform connectors.",
      solutionArchitecture:
        "A scheduled synchronization engine polls each ad platform's API on a five-minute cycle, normalizes the responses into a unified schema, and writes to a centralized data store that downstream internal platforms (CRM, reporting, optimization tools) query directly.",
      coreFeatures: [
        "Unified data model across six advertising platforms.",
        "Five-minute incremental synchronization.",
        "Centralized account and campaign data store.",
        "Downstream API layer for internal platform consumption.",
      ],
      engineeringChallenges: [
        "Normalizing inconsistent data models and rate limits across six third-party APIs.",
        "Maintaining five-minute sync freshness at scale across 3,000+ accounts.",
        "Designing for resilience against intermittent third-party API failures.",
      ],
      outcomes: [
        "Became the single source of truth powering CRM, reporting and optimization platforms.",
        "Data freshness improved to a consistent five-minute cycle across all connected platforms.",
      ],
    },
    relatedProjectSlugs: ["crm-asset-management-platform", "media-net-campaign-platform"],
  },
  {
    slug: "crm-asset-management-platform",
    name: "CRM & Asset Management Platform",
    category: "Full-Stack / Business Automation",
    description:
      "A centralized platform for managing advertising assets, account inventories and operational workflows.",
    featured: true,
    featuredOrder: 2,
    keyAchievements: [
      "Advertising account management.",
      "Page and pixel inventory.",
      "Asset request management.",
      "Cost auditing.",
      "Slack alerts.",
      "Operational visibility.",
    ],
    features: [
      "Advertising account management.",
      "Page and pixel inventory.",
      "Asset request management.",
      "Cost auditing.",
      "Slack alerts.",
      "Operational visibility.",
    ],
    technology: ["React", "Node.js", "MySQL", "Slack API"],
    impact: "Used daily by 60+ people",
    metrics: [{ label: "Daily Active Users", value: "60+" }],
    image: {
      src: null,
      alt: "CRM and Asset Management Platform dashboard",
    },
    caseStudy: {
      overview:
        "An internal platform that centralizes advertising asset inventories (accounts, pages, pixels) and the operational workflows built around them.",
      businessProblem:
        "Advertising operations teams managed accounts, page/pixel assets and audit requests through scattered spreadsheets and manual Slack messages, creating inconsistent records and slow turnaround on asset requests.",
      roleAndOwnership:
        "Directed the platform's architecture and feature delivery, owning the data model for assets and the automation layer connecting it to Slack.",
      solutionArchitecture:
        "A full-stack web application backed by a relational data model for accounts, pages and pixels, with an asset request workflow that triggers automated Slack notifications and a cost-auditing module for operational visibility.",
      coreFeatures: [
        "Centralized advertising account and asset inventory.",
        "Asset request workflow with status tracking.",
        "Automated Slack alerts on request and audit events.",
        "Cost auditing dashboards.",
      ],
      engineeringChallenges: [
        "Designing a data model flexible enough to represent heterogeneous asset types (accounts, pages, pixels).",
        "Keeping Slack notifications reliable and actionable without becoming noise.",
      ],
      outcomes: [
        "Adopted as the daily operational tool for 60+ team members.",
        "Replaced manual spreadsheet-based asset tracking with a single system of record.",
      ],
    },
    relatedProjectSlugs: ["all-platform-backend-engine", "atom-domain-deployment-automation"],
  },
  {
    slug: "atom-domain-deployment-automation",
    name: "Atom — Domain & Deployment Automation",
    category: "Cloud Engineering / Infrastructure Automation",
    description:
      "An automation platform designed to simplify domain provisioning and landing-page deployment.",
    featured: true,
    featuredOrder: 3,
    keyAchievements: [
      "AWS domain setup.",
      "Automated landing-page deployment.",
      "Landing-page editing.",
      "Competitor-page replication workflows.",
      "Affiliate campaign infrastructure.",
    ],
    features: [
      "AWS domain setup.",
      "Automated landing-page deployment.",
      "Landing-page editing.",
      "Competitor-page replication workflows.",
      "Affiliate campaign infrastructure.",
    ],
    technology: ["AWS", "CloudFront", "Route53", "Automation Systems"],
    impact: "Reduced setup time from ~1 hour to 5 minutes",
    metrics: [
      { label: "Setup Time Before", value: "~1 hr" },
      { label: "Setup Time After", value: "5 min" },
    ],
    image: {
      src: null,
      alt: "Atom domain and deployment automation workflow",
    },
    caseStudy: {
      overview:
        "A self-serve automation platform that takes domain provisioning and landing-page deployment from a manual, hour-long process down to a five-minute workflow.",
      businessProblem:
        "Launching new affiliate campaigns required manually registering domains, configuring DNS and CDN settings, and deploying landing pages — a process that took approximately one hour per domain and did not scale with campaign velocity.",
      roleAndOwnership:
        "Designed and built the automation platform end-to-end, including the AWS provisioning layer and the landing-page editing and replication tooling.",
      solutionArchitecture:
        "A workflow engine orchestrates AWS Route53 domain configuration and CloudFront distribution setup, paired with a landing-page builder that supports direct editing and structured replication of competitor page layouts for affiliate campaigns.",
      coreFeatures: [
        "One-click AWS domain and CloudFront provisioning.",
        "Automated landing-page deployment pipeline.",
        "In-platform landing-page editing.",
        "Competitor-page replication workflow for affiliate campaigns.",
      ],
      engineeringChallenges: [
        "Automating multi-step AWS provisioning (Route53 + CloudFront) reliably without manual intervention.",
        "Building a page-replication workflow that stayed compliant and maintainable at campaign scale.",
      ],
      outcomes: [
        "Reduced domain and landing-page setup time from approximately one hour to five minutes.",
        "Became the standard infrastructure path for affiliate campaign launches.",
      ],
    },
    relatedProjectSlugs: ["crm-asset-management-platform", "media-net-campaign-platform"],
  },
  {
    slug: "media-net-campaign-platform",
    name: "Media.net Campaign Platform",
    category: "API Engineering / AI / Automation",
    description:
      "A campaign management and intelligence platform combining multiple advertising and AI services.",
    featured: true,
    featuredOrder: 4,
    keyAchievements: [
      "Media.net API integration.",
      "Facebook API integration.",
      "OpenAI integration.",
      "Historical performance analysis.",
      "Automated budget and strategy changes.",
      "AI-powered creative generation.",
    ],
    features: [
      "Media.net API integration.",
      "Facebook API integration.",
      "OpenAI integration.",
      "Historical performance analysis.",
      "Automated budget and strategy changes.",
      "AI-powered creative generation.",
    ],
    technology: ["Media.net API", "Meta API", "OpenAI API"],
    image: {
      src: null,
      alt: "Media.net Campaign Platform dashboard",
    },
    caseStudy: {
      overview:
        "A campaign intelligence platform that combines Media.net and Facebook advertising data with OpenAI-powered analysis to drive automated optimization and creative generation.",
      businessProblem:
        "Campaign managers needed to continuously analyze historical performance across Media.net and Facebook to adjust budgets and strategy, and separately brief creative changes — both time-intensive, manual processes.",
      roleAndOwnership:
        "Built the integration layer across Media.net, Facebook and OpenAI APIs, and the automation logic that connects performance analysis to budget and creative decisions.",
      solutionArchitecture:
        "The platform ingests historical performance data from Media.net and Facebook APIs, feeds it through OpenAI for analysis and recommendation generation, and applies approved budget/strategy changes automatically while also generating AI-assisted creative variants.",
      coreFeatures: [
        "Combined Media.net and Facebook performance data integration.",
        "OpenAI-powered historical performance analysis.",
        "Automated budget and strategy adjustment.",
        "AI-powered advertising creative generation.",
      ],
      engineeringChallenges: [
        "Reconciling performance metrics across two differently structured advertising APIs.",
        "Designing safe automation boundaries for budget and strategy changes driven by AI recommendations.",
      ],
      outcomes: [
        "Automated a previously manual historical analysis and optimization workflow.",
        "Introduced AI-assisted creative generation into the campaign workflow.",
      ],
    },
    relatedProjectSlugs: ["all-platform-backend-engine", "atom-domain-deployment-automation"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return [...projects]
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
}

export function getRelatedProjects(project: Project): Project[] {
  if (!project.relatedProjectSlugs) return [];
  return project.relatedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is Project => Boolean(p));
}
