export interface SocialLink {
  label: string;
  url: string;
  icon: "linkedin" | "github" | "email";
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  designation: string;
  location: string;
  email: string;
  brandStatement: string;
  heroHeadline: string;
  heroDescription: string;
  availability: {
    isAvailable: boolean;
    label: string;
  };
  socialLinks: SocialLink[];
  resumeUrl: string;
  profileImage: {
    src: string | null;
    alt: string;
  };
}

export interface Metric {
  value: string;
  label: string;
  description: string;
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string[];
  technologies?: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription?: string;
  featured: boolean;
  featuredOrder?: number;
  keyAchievements: string[];
  features?: string[];
  technology: string[];
  impact?: string;
  metrics?: ProjectMetric[];
  image: {
    src: string | null;
    alt: string;
  };
  caseStudy: {
    overview: string;
    businessProblem: string;
    roleAndOwnership: string;
    solutionArchitecture: string;
    coreFeatures: string[];
    engineeringChallenges: string[];
    outcomes: string[];
  };
  relatedProjectSlugs?: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  achievements: string[];
  image?: {
    src: string | null;
    alt: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
}
