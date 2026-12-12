import type { PersonalInfo, Metric, FocusArea, NavLink } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Shubham Kumar Chandrabansi",
  shortName: "Shubham",
  designation: "Tech Lead / Technical Product Manager",
  location: "Delhi, India",
  email: "shubhamchandrabansi@gmail.com",
  brandStatement: "I build systems that make businesses scale.",
  heroHeadline: "I build systems that make businesses scale.",
  heroDescription:
    "I'm a Tech Lead and Technical Product Manager focused on building scalable applications, intelligent automation platforms and impactful business systems.",
  availability: {
    isAvailable: true,
    label: "Open to connect",
  },
  socialLinks: [
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/shubhamchandrabansi",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      url: "https://github.com/shubhamchandrabansi",
      icon: "github",
    },
    {
      label: "Email",
      url: "mailto:shubhamchandrabansi@gmail.com",
      icon: "email",
    },
  ],
  resumeUrl: "/resume.pdf",
};

export const metrics: Metric[] = [
  {
    value: "15+",
    label: "Internal Platforms",
    description: "Architecture and delivery ownership.",
  },
  {
    value: "7",
    label: "Engineering Team Members",
    description: "Engineering team leadership.",
  },
  {
    value: "3,000+",
    label: "Advertising Accounts",
    description: "Integrated advertising data infrastructure.",
  },
  {
    value: "60,000+",
    label: "Campaigns",
    description: "Campaign performance data coverage.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Software Engineering",
    description:
      "Architecting and shipping full-stack, production-grade applications.",
  },
  {
    title: "Automation & Systems",
    description:
      "Turning repetitive operational workflows into reliable, scalable systems.",
  },
  {
    title: "Technical Leadership",
    description:
      "Leading engineering teams and owning technical delivery end-to-end.",
  },
];

export const aboutContent = {
  heading: "Engineering beyond writing code.",
  biography: [
    "I'm an engineering professional who enjoys solving complex problems through software.",
    "My journey has evolved from building full-stack applications to leading engineering teams, architecting business-critical platforms, and most recently stepping into technical product management — translating business strategy into engineering execution.",
    "I enjoy turning repetitive workflows into reliable systems that save time, improve visibility and help businesses scale.",
    "My approach combines hands-on development, system architecture, technical leadership and business-oriented problem solving.",
  ],
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const contactCta = {
  headline: "Have an interesting engineering challenge?",
  description:
    "I'm always interested in connecting with people building ambitious products and solving meaningful engineering problems.",
  primaryCta: "Let's Talk",
};
