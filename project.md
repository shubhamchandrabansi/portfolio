# PRD & DEVELOPMENT SPECIFICATION
# Shubham Kumar Chandrabansi — Personal Portfolio Website

**Project:** Personal Engineering Portfolio  
**Owner:** Shubham Kumar Chandrabansi  
**Version:** 1.0  
**Status:** Ready for Development  
**Primary Objective:** Professional Opportunities  
**Target Audience:** Recruiters, CTOs, Engineering Managers, Founders and Technology Leaders.

---

# 1. PROJECT OVERVIEW

Build a premium, modern, dark-themed personal portfolio website for Shubham Kumar Chandrabansi.

The portfolio should position him as a:

- Tech Lead
- Full-Stack Engineer
- Engineering & Automation Specialist

This should NOT look like a generic developer portfolio or a basic resume website.

The website should communicate that Shubham is an engineering professional who can:

1. Architect and develop scalable software platforms.
2. Build complex automation systems.
3. Integrate multiple APIs and third-party services.
4. Lead engineering teams and manage technical delivery.
5. Translate business requirements into production-ready software.
6. Deliver measurable business impact through engineering.

The website should feel premium, technically sophisticated, minimal and memorable.

**Core brand statement:**

"I build systems that make businesses scale."

---

# 2. DESIGN DIRECTION

## 2.1 Visual Identity

Design style: Premium Dark Engineering / Editorial Portfolio.

References for the overall aesthetic:
- Minimal award-winning developer portfolios.
- Linear's design language.
- Vercel's typography and layout.
- Modern SaaS product interfaces.
- Editorial-style typography and asymmetric layouts.

Do not directly copy any reference website.

## 2.2 Color Palette

Use the following design tokens:

- Main background: #101110
- Secondary background: #151815
- Card background: #191C19
- Primary accent: #A5E56B
- Primary text: #F3F4F1
- Secondary text: #A0A69F
- Borders: #292E29
- Muted text: #737A73

Use lime green sparingly for:
- Primary CTAs.
- Highlighted numbers.
- Active navigation.
- Small visual accents.
- Interactive states.

Avoid excessive gradients and glowing effects.

## 2.3 Typography

Recommended fonts:

- Headings: Space Grotesk
- Body: Inter
- Technical labels: JetBrains Mono

Typography should have a strong editorial hierarchy.

Use large headlines, generous whitespace and readable body text.

## 2.4 Design Principles

- Minimal but visually rich.
- Strong visual hierarchy.
- Spacious layouts.
- Subtle borders.
- Carefully designed cards.
- Consistent spacing.
- Smooth micro-interactions.
- Responsive across all devices.

Avoid:
- Generic template appearance.
- Excessive glassmorphism.
- Too many floating elements.
- Unnecessary 3D animations.
- Skill percentage bars.
- Excessive gradients.
- Unprofessional stock imagery.

---

# 3. TECHNOLOGY STACK

Use the following technologies:

## Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Animation
- Framer Motion

## Icons
- Lucide React

## Typography
- Google Fonts: Space Grotesk, Inter and JetBrains Mono.

## Deployment
- Vercel

## Contact Form
- Next.js API Route
- Email provider integration, configurable through environment variables.

## Content Management
Initially use structured TypeScript data files.

Do not introduce a database or CMS in V1.

## Important Development Rules

- Use reusable React components.
- Use TypeScript interfaces for structured data.
- Maintain a clean component architecture.
- Keep content separate from UI components.
- Follow Next.js best practices.
- Use server components by default.
- Use client components only when interaction requires them.
- Avoid unnecessary dependencies.
- Do not expose API keys.
- Ensure production-ready code.

---

# 4. WEBSITE INFORMATION ARCHITECTURE

Create the following routes:

/
/about
/experience
/projects
/projects/[slug]
/contact

The homepage should contain all major portfolio sections.

Individual routes should provide additional depth.

## Main Navigation

Left:
SHUBHAM.

Right:
- Home
- About
- Experience
- Projects
- Contact

Include a prominent "Let's Connect" button.

Navigation requirements:
- Sticky navigation.
- Transparent background initially.
- Subtle background and border on scroll.
- Smooth anchor navigation on homepage.
- Responsive mobile navigation.
- Active route indicator.

---

# 5. HOMEPAGE SPECIFICATION

The homepage is the most important page.

Implement the following sections in this exact order.

## SECTION 01 — HERO

Design a two-column hero section.

Left column:
- Small professional designation label.
- Large headline.
- Professional introduction.
- Primary and secondary CTAs.
- Social profile links.

Right column:
- Professional portrait.
- Subtle background geometry.
- Optional technical decorative details.

Content:

Designation:
TECH LEAD / FULL-STACK ENGINEER

Main headline:

"I build systems that make businesses scale."

Description:

"I'm a Tech Lead and Full-Stack Engineer focused on building scalable applications, intelligent automation platforms and impactful business systems."

Buttons:
- Explore My Work
- Download Resume

Social links:
- LinkedIn
- GitHub
- Email

Include a subtle availability indicator only if availability is confirmed. Do not assume the user is actively seeking employment.

Hero should occupy a significant portion of the initial viewport.

Desktop:
- Text on left.
- Portrait on right.

Mobile:
- Text first.
- Portrait below the introduction.
- Buttons stacked or wrapped appropriately.

Use an actual user-provided photograph when available.

Do not generate a fake portrait of the portfolio owner.

## SECTION 02 — ENGINEERING METRICS

Display four metric cards.

Metric 1:
15+
Internal Platforms

Metric 2:
7
Engineering Team Members

Metric 3:
3,000+
Advertising Accounts

Metric 4:
60,000+
Campaigns

Supporting descriptions:

- Platforms: Architecture and delivery ownership.
- Team: Engineering team leadership.
- Accounts: Integrated advertising data infrastructure.
- Campaigns: Campaign performance data coverage.

Use subtle count-up animations when the section enters the viewport.

Important: Do not imply that Shubham personally managed all 3,000+ accounts or campaigns. These metrics describe platform coverage.

## SECTION 03 — ABOUT ME

Section heading:

"Engineering beyond writing code."

Content:

"I'm an engineering professional who enjoys solving complex problems through software.

My journey has evolved from building full-stack applications to leading engineering teams and architecting business-critical platforms.

I enjoy turning repetitive workflows into reliable systems that save time, improve visibility and help businesses scale.

My approach combines hands-on development, system architecture, technical leadership and business-oriented problem solving."

Include:
- Professional portrait or alternate crop.
- Short biography.
- Link to the About page.
- Three focus areas:

1. Software Engineering
2. Automation & Systems
3. Technical Leadership

## SECTION 04 — PROFESSIONAL EXPERIENCE

Design a vertical timeline.

Experience 1:

Position: Tech Lead  
Company: Pear Media LLC  
Location: Noida  
Duration: March 2025 – Present

Responsibilities:

- Lead architecture, planning and delivery for a seven-member engineering team, grown from a team of one.
- Own architecture and delivery across 15+ internal automation platforms.
- Architect an all-platform data backend integrating Meta, Google, TikTok, Snapchat, NewsBreak and SmartNews.
- Built infrastructure syncing data every five minutes across 3,000+ advertising accounts and 60,000+ campaigns.
- Directed CRM and asset-management platforms used by 60+ daily users.
- Directed an HRMS platform adopted by 90+ employees.
- Reduced domain and landing-page setup from approximately one hour to five minutes.
- Reduced campaign optimization, reporting and auditing workflows from approximately one hour to ten minutes.
- Manage advertiser and partner relationships.
- Lead advertising operations and client delivery teams.

Position: Full Stack Developer  
Company: Pear Media LLC  
Location: Noida  
Duration: March 2024 – March 2025

Responsibilities:

- Built an internal performance analytics dashboard using React, Node.js and MySQL.
- Tracked spend, revenue, CPC, CTR and EPC across live campaigns.
- Built domain management and landing-page deployment infrastructure using AWS and CloudFront.
- Supported infrastructure for 600+ live domains.
- Integrated RedTrack, Voluum and ClickFlare.
- Monitored uptime and improved platform performance.

Use a clear visual distinction between the two roles while maintaining a connected career timeline.

## SECTION 05 — FEATURED PROJECTS

Section title:

"Selected Engineering Work"

Subtitle:

"Systems, platforms and automations built to solve real-world business problems."

Show four featured project cards.

### PROJECT 01: ALL-PLATFORM BACKEND ENGINE

Category:
Data Engineering / API Integration / Platform Engineering

Description:

"Unified advertising data infrastructure connecting multiple advertising platforms into a centralized backend."

Key achievements:
- Six advertising platform integrations.
- 3,000+ advertising accounts.
- 60,000+ campaigns.
- Data synchronization every five minutes.

Technology:
APIs, Backend Engineering, Data Integration.

### PROJECT 02: CRM & ASSET MANAGEMENT PLATFORM

Category:
Full-Stack / Business Automation

Description:

"A centralized platform for managing advertising assets, account inventories and operational workflows."

Features:
- Advertising account management.
- Page and pixel inventory.
- Asset request management.
- Cost auditing.
- Slack alerts.
- Operational visibility.

Impact:
Used daily by 60+ people.

### PROJECT 03: ATOM — DOMAIN & DEPLOYMENT AUTOMATION

Category:
Cloud Engineering / Infrastructure Automation

Description:

"An automation platform designed to simplify domain provisioning and landing-page deployment."

Features:
- AWS domain setup.
- Automated landing-page deployment.
- Landing-page editing.
- Competitor-page replication workflows.
- Affiliate campaign infrastructure.

Impact:
Reduced setup time from approximately one hour to five minutes.

Technology:
AWS, CloudFront, Route53 and automation systems.

### PROJECT 04: MEDIA.NET CAMPAIGN PLATFORM

Category:
API Engineering / AI / Automation

Description:

"A campaign management and intelligence platform combining multiple advertising and AI services."

Features:
- Media.net API integration.
- Facebook API integration.
- OpenAI integration.
- Historical performance analysis.
- Automated budget and strategy changes.
- AI-powered creative generation.

Technology:
Media.net API, Meta API, OpenAI API.

## PROJECT CARD DESIGN

Every project card must have:

- Project name.
- Category label.
- Short description.
- Main project visual.
- Technology tags.
- Key metric or outcome.
- View Case Study link.

Use an asymmetric grid.

Make the first project visually prominent.

Use custom UI mockups or authorized, sanitized screenshots.

Never use invented screenshots that falsely imply they are real production software.

## SECTION 06 — TECHNICAL EXPERTISE

Heading:

"Tools I use to build and scale systems."

Organize technologies into categories.

Languages:
- JavaScript
- Python
- PHP
- C
- C++

Frontend:
- React.js
- HTML5
- CSS3

Backend:
- Node.js
- Express.js
- Flask

Databases:
- MySQL
- PostgreSQL

Cloud & Infrastructure:
- AWS
- CloudFront
- Namecheap

APIs & Integrations:
- Meta Ads
- Google Ads
- TikTok Ads
- Snapchat
- NewsBreak
- SmartNews
- RedTrack
- Voluum
- ClickFlare
- OpenAI

Engineering Leadership:
- System Design
- Technical Architecture
- Code Review
- Team Mentorship
- Sprint Planning

Design requirements:
- Categorized skill groups.
- Technology icons where appropriate.
- Minimal badges.
- No skill percentage bars.
- No arbitrary proficiency ratings.

## SECTION 07 — LEADERSHIP & ACHIEVEMENTS

Heading:

"Leadership beyond the workplace."

Highlight:

Google Developer Student Club — Chandigarh University

Position:
University Lead

Duration:
July 2022 – June 2023

Achievements:
- Organized technical events.
- Trained students in Android, Flutter, Google Cloud and TensorFlow.
- Organized DevFest Chandigarh with Google Developer Groups.
- Ranked fifth in Google Cloud Security Challenge.

Use a visually interesting layout with optional achievement imagery.

## SECTION 08 — CONTACT CTA

Design a visually strong final section.

Headline:

"Have an interesting engineering challenge?"

Description:

"I'm always interested in connecting with people building ambitious products and solving meaningful engineering problems."

Primary CTA:
Let's Talk

Contact information:
shubhamchandrabansi@gmail.com

Additional links:
- LinkedIn
- GitHub

Include a contact form with:
- Name
- Email
- Subject
- Message

Requirements:
- Form validation.
- Loading state.
- Success state.
- Error state.
- Spam protection.
- Secure server-side processing.

Do not pretend a message was sent if the email integration is not configured.

---

# 6. PROJECT CASE STUDY PAGE

Create a reusable project case-study template.

Route:
/projects/[slug]

Each case study should contain:

1. Project title and category.
2. Short project introduction.
3. Project overview.
4. Business problem.
5. My role and ownership.
6. Solution architecture.
7. Technical stack.
8. Core features.
9. Engineering challenges.
10. Measurable outcomes.
11. Related projects.
12. Back to Projects CTA.

Include:
- Architecture diagrams.
- Sanitized screenshots.
- Workflow diagrams.
- Technical explanations.
- Metrics.

Do not fabricate technical implementation details that have not been provided.

If information is missing, create clearly marked content placeholders for the owner to complete.

---

# 7. ABOUT PAGE

Route:
/about

Include:

- Larger professional biography.
- Career journey.
- Engineering philosophy.
- Leadership approach.
- Areas of interest.
- Personal photograph.
- Resume CTA.

Keep the tone professional, direct and authentic.

Avoid exaggerated claims and generic motivational content.

---

# 8. EXPERIENCE PAGE

Route:
/experience

Create a detailed professional timeline.

Include:
- Company.
- Designation.
- Duration.
- Responsibilities.
- Achievements.
- Technologies used.

Clearly differentiate professional experience from university leadership and educational achievements.

---

# 9. CONTACT PAGE

Route:
/contact

Include:
- Contact introduction.
- Email.
- LinkedIn.
- GitHub.
- Contact form.

Use the same visual design system as the homepage.

---

# 10. ANIMATIONS & INTERACTIONS

Use Framer Motion selectively.

Required interactions:

1. Smooth page transitions where appropriate.
2. Hero text entrance animation.
3. Subtle portrait entrance.
4. Scroll-triggered section reveals.
5. Metric count-up animations.
6. Project card hover interactions.
7. Navigation active states.
8. Button hover transitions.
9. Mobile navigation animation.

Animation rules:

- Keep animations subtle and professional.
- Avoid animation overload.
- Avoid unnecessary parallax.
- Respect prefers-reduced-motion.
- Ensure content remains readable if animation is disabled.

Performance must take priority over visual effects.

---

# 11. RESPONSIVE DESIGN

Support:

- Desktop: 1440px and above.
- Laptop: 1024px–1439px.
- Tablet: 768px–1023px.
- Mobile: 320px–767px.

Requirements:

- No horizontal overflow.
- Responsive typography.
- Proper image cropping.
- Touch-friendly buttons.
- Mobile-friendly navigation.
- Proper card stacking.
- Readable content widths.

The mobile experience must be designed intentionally, not simply scaled down from desktop.

---

# 12. SEO & PERFORMANCE

Implement:

- Page-specific title and meta descriptions.
- Open Graph metadata.
- Twitter/social preview metadata.
- Sitemap.xml.
- robots.txt.
- Semantic HTML.
- Canonical URLs.
- Structured Person metadata.
- Optimized image delivery.
- Lazy loading.
- Proper heading hierarchy.

Performance targets:

- Lighthouse Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

These are targets to validate after implementation, not assumed results.

---

# 13. CONTENT & ASSET MANAGEMENT

Keep portfolio content outside UI components.

Recommended files:

src/data/
- personal.ts
- experience.ts
- projects.ts
- skills.ts
- achievements.ts

Use typed interfaces.

Create clear placeholders for:

- Profile photograph.
- Resume PDF.
- Project screenshots.
- Architecture diagrams.
- GitHub URL.
- Custom domain.

Contact information:

Name: Shubham Kumar Chandrabansi

Email: shubhamchandrabansi@gmail.com

Location: Delhi, India

LinkedIn:
https://linkedin.com/in/shubhamchandrabansi

GitHub:
[ADD GITHUB URL]

Do not invent social media URLs.

---

# 14. PROJECT DIRECTORY STRUCTURE

Use the following recommended architecture:

shubham-portfolio/
│
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── achievements/
│   ├── resume.pdf
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── experience/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── projects/
│   │   └── ui/
│   │
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── types/
│
├── .env.example
├── package.json
└── README.md

You may adjust this structure when appropriate, but maintain separation of concerns.

---

# 15. NON-FUNCTIONAL REQUIREMENTS

Security:
- No exposed API credentials.
- Validate contact form on the server.
- Never expose internal company URLs or confidential information.

Maintainability:
- Reusable components.
- Strict TypeScript.
- Clean code.
- Consistent naming.
- No unnecessary duplication.

Accessibility:
- Keyboard navigation.
- Focus indicators.
- Proper contrast.
- Alt text.
- Semantic markup.

Reliability:
- No broken navigation.
- No dead CTA buttons.
- No missing images.
- No broken resume links.
- Proper error handling.

---

# 16. DEVELOPMENT PHASES

Implement in the following order.

PHASE 1 — PROJECT FOUNDATION
- Inspect existing repository.
- Initialize Next.js if necessary.
- Configure TypeScript and Tailwind.
- Configure fonts.
- Create design tokens.
- Build layout and navigation.

PHASE 2 — HOMEPAGE
- Hero.
- Metrics.
- About.
- Experience.
- Featured projects.
- Technical expertise.
- Leadership.
- Contact.

PHASE 3 — INTERNAL PAGES
- About page.
- Experience page.
- Projects listing.
- Dynamic case-study template.
- Contact page.

PHASE 4 — FUNCTIONALITY
- Resume download.
- Contact form.
- Animations.
- Social links.
- Metadata and SEO.

PHASE 5 — QUALITY ASSURANCE
- TypeScript checks.
- Linting.
- Production build.
- Responsive testing.
- Link validation.
- Accessibility testing.
- Performance optimization.

---

# 17. ACCEPTANCE CRITERIA

The project is considered complete when:

[ ] Homepage is fully implemented.

[ ] All navigation routes work.

[ ] Design matches the approved dark engineering aesthetic.

[ ] Website is responsive across desktop, tablet and mobile.

[ ] Hero section has a professional portrait placeholder.

[ ] Metrics display accurate information.

[ ] Experience section reflects the resume.

[ ] Featured project cards are functional.

[ ] Individual project case-study pages work.

[ ] Technical skills are categorized.

[ ] Leadership and achievements are displayed.

[ ] Resume download works when the PDF is provided.

[ ] Contact form has proper validation and feedback.

[ ] All social links point to valid destinations.

[ ] No fabricated project information is presented as fact.

[ ] No confidential company information is exposed.

[ ] No dead buttons or placeholder navigation links.

[ ] SEO metadata is implemented.

[ ] Production build succeeds.

[ ] Lighthouse targets are tested.

---

# 18. INSTRUCTIONS FOR CLAUDE CODE

You are acting as a Senior Frontend Engineer, UI/UX Designer and Technical Architect.

Your responsibility is to implement this complete portfolio website.

Follow these instructions:

1. First inspect the current repository and its existing structure.
2. If an existing Next.js project is present, work within it instead of recreating it.
3. If no project exists, initialize the recommended stack.
4. Implement the design system before building individual sections.
5. Build reusable components rather than one giant page component.
6. Keep all personal and project content in structured data files.
7. Implement the homepage first and verify its visual quality before proceeding to secondary pages.
8. Ensure every interactive element actually works.
9. Use appropriate placeholder assets where real photographs or screenshots are unavailable.
10. Never invent personal details, project features, metrics or achievements.
11. Do not block development while waiting for missing assets. Use clearly identifiable placeholders.
12. Use professional, production-quality code.
13. Test the application after every major implementation phase.
14. Run linting, TypeScript checks and a production build.
15. Fix errors before declaring completion.

## DESIGN QUALITY EXPECTATION

The finished website should look like a professionally designed engineering portfolio, not a generic AI-generated template.

Pay special attention to:
- Typography.
- Spacing.
- Layout composition.
- Responsive behavior.
- Project card design.
- Image treatment.
- Consistent visual hierarchy.
- Micro-interactions.

Do not sacrifice design quality just to finish quickly.

## EXECUTION STRATEGY

Start by presenting a brief implementation plan and repository assessment.

Then implement Phase 1 and Phase 2.

Once the homepage is complete:
- Run the application.
- Inspect it in the browser if browser tooling is available.
- Correct visual and responsive issues.
- Continue with the remaining phases.

Do not stop after creating a design plan or basic scaffold.

The objective is a fully functional, polished and deployable personal portfolio website.

**FINAL PRODUCT GOAL:**

When a recruiter, CTO or engineering leader visits this website, they should immediately understand that Shubham is an engineer who can architect systems, build production applications, automate complex workflows and lead engineering teams.

Build for credibility, clarity and professional impact.