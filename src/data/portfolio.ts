export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  roles: {
    title: string;
    duration?: string;
  }[];
  duration: string;
  location?: string;
  workMode?: string;
  isCurrent?: boolean;
  isFeatured?: boolean;
  logoSrc: string | null;
  monogram: string;
  highlights: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "calendar"
    | "megaphone"
    | "handshake"
    | "users"
    | "share"
    | "clipboard";
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  programme: string;
  duration?: string;
  gradeLabel: string;
  gradeValue: string;
  logoSrc: string | null;
  monogram: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const portfolioConfig = {
  seo: {
    title: "Shouvik Datta | Event Organiser & PR Professional",
    description:
      "Explore Shouvik Datta's professional portfolio, featuring experience in event coordination, public relations, outreach, sponsorships, management and student community leadership.",
    keywords: [
      "Shouvik Datta",
      "Event Organiser Kolkata",
      "Event Management",
      "Event Coordination",
      "Event Operations",
      "Public Relations",
      "Sponsorship and Outreach",
    ],
  },

  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Capabilities", href: "#capabilities", id: "capabilities" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Approach", href: "#approach", id: "approach" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] satisfies NavItem[],

  profile: {
    name: "Shouvik Datta",
    monogram: "SD",
    eyebrow: "HELLO, I'M SHOUVIK DATTA",
    headline: "Turning Ideas Into Experiences.",
    supportingHeadline:
      "Event Organising | Event Operations | PR & Outreach | Sponsorships",
    heroDescription:
      "Passionate about bringing people together, coordinating teams and creating meaningful experiences through effective planning, communication and collaboration.",
    availabilityText: "Open to Event Opportunities",
    shortLocation: "Kolkata, India",
    photoSrc: "/images/profile.jpg",
    photoAlt: "Shouvik Datta — Event Organiser & PR Professional",
    primaryCta: {
      label: "Explore My Experience",
      href: "#experience",
    },
    secondaryCta: {
      label: "Let's Collaborate",
      href: "#contact",
    },
  },

  about: {
    eyebrow: "01 / ABOUT",
    heading: "More Than Just Organisation. It's About Creating Experiences.",
    summary:
      "Computer Science Engineering student at Brainware University and the IIT Madras BS Degree Programme, actively leading public relations, outreach, sponsorships, social media, and management operations across student communities. Focused on building a career in event management, event operations, public relations, and event coordination.",
    qualities: [
      "Team Coordination",
      "Leadership",
      "Communication",
      "Public Relations",
      "Outreach",
      "Sponsorship Coordination",
      "Management Operations",
      "Community Engagement",
      "Social Media Management",
    ],
  },

  capabilities: {
    eyebrow: "02 / CAPABILITIES",
    heading: "What I Bring to the Table",
    items: [
      {
        id: "event-planning",
        title: "Event Planning & Coordination",
        description:
          "Planning activities, coordinating responsibilities and supporting smooth execution.",
        icon: "calendar",
      },
      {
        id: "public-relations",
        title: "Public Relations",
        description:
          "Professional communication, relationship building and maintaining external connections.",
        icon: "megaphone",
      },
      {
        id: "sponsorship-partnerships",
        title: "Sponsorship & Partnerships",
        description:
          "Outreach, sponsorship communication and supporting partnership development.",
        icon: "handshake",
      },
      {
        id: "team-management",
        title: "Team Management",
        description:
          "Working with different teams and coordinating responsibilities.",
        icon: "users",
      },
      {
        id: "social-media",
        title: "Social Media & Promotion",
        description:
          "Managing social media activities, digital communication and promotional efforts.",
        icon: "share",
      },
      {
        id: "event-operations",
        title: "Event Operations",
        description:
          "Supporting operational planning, coordination and internal management processes.",
        icon: "clipboard",
      },
    ] satisfies CapabilityItem[],
  },

  experience: {
    eyebrow: "03 / EXPERIENCE",
    heading: "Experience & Leadership",
    items: [
      {
        id: "code-crafters",
        organisation: "Code Crafters – IIT MADRAS BS Degree",
        roles: [
          { title: "PR & Outreach Lead" },
          { title: "Sponsorship Team" },
        ],
        duration: "April 2025 – Present",
        isCurrent: true,
        isFeatured: true,
        logoSrc: null,
        monogram: "CC",
        highlights: [
          "Public relations, external communication, and community engagement.",
          "Sponsorship coordination and collaboration outreach.",
          "Cross-team coordination and organisational activities.",
        ],
      },
      {
        id: "bharat-gaming-news",
        organisation: "Bharat Gaming News",
        roles: [{ title: "Management Intern" }],
        duration: "October 2025 – January 2026",
        location: "Barasat, West Bengal, India",
        workMode: "Hybrid",
        isFeatured: true,
        logoSrc: null,
        monogram: "BG",
        highlights: [
          "Planning, organising, and managing internal operational processes.",
          "Event planning support and cross-team communication.",
          "Organisational and management coordination.",
        ],
      },
      {
        id: "avasya-society",
        organisation: "AVASYA Society",
        roles: [
          { title: "PR & Outreach Core", duration: "Mar 2025 – Nov 2025" },
          { title: "Social Media Manager", duration: "Mar 2025 – Sep 2025" },
        ],
        duration: "March 2025 – November 2025",
        isFeatured: true,
        logoSrc: null,
        monogram: "AV",
        highlights: [
          "Public relations, external outreach, and community engagement.",
          "Social media management and promotional communication.",
        ],
      },
      {
        id: "rasor",
        organisation: "RaSoR – Ramanujan Society of Research",
        roles: [{ title: "PR and Outreach Core" }],
        duration: "June 2025 – September 2025",
        logoSrc: null,
        monogram: "RS",
        highlights: [
          "Communication, outreach, and engagement within an academic research community.",
        ],
      },
      {
        id: "iris-society",
        organisation: "IRIS Society",
        roles: [{ title: "Sponsorship & Outreach Core" }],
        duration: "April 2025 – June 2025",
        logoSrc: null,
        monogram: "IR",
        highlights: [
          "Sponsorship outreach, external communication, and collaboration support.",
        ],
      },
    ] satisfies ExperienceItem[],
  },

  education: {
    eyebrow: "04 / EDUCATION",
    heading: "Academic Background",
    items: [
      {
        id: "iitm",
        institution: "Indian Institute of Technology Madras",
        degree: "Bachelor of Science – BS",
        programme: "Data Science and Applications",
        gradeLabel: "Grade",
        gradeValue: "8.0",
        logoSrc: null,
        monogram: "IITM",
      },
      {
        id: "brainware",
        institution: "Brainware University",
        degree: "Bachelor of Technology",
        programme: "Computer Science and Engineering",
        duration: "August 2024 – August 2028",
        gradeLabel: "Current Grade",
        gradeValue: "9.21",
        logoSrc: null,
        monogram: "BWU",
      },
    ] satisfies EducationItem[],
  },

  approach: {
    eyebrow: "05 / APPROACH",
    heading: "How I Approach Every Event",
    steps: [
      {
        step: "01",
        title: "Understand",
        description:
          "Understanding the event's objectives, audience and requirements.",
      },
      {
        step: "02",
        title: "Plan",
        description:
          "Organising tasks, timelines, responsibilities and communication.",
      },
      {
        step: "03",
        title: "Coordinate",
        description:
          "Working with people, teams, partners and stakeholders.",
      },
      {
        step: "04",
        title: "Execute",
        description:
          "Supporting smooth operations and delivering a successful experience.",
      },
    ] satisfies ApproachStep[],
  },

  contact: {
    eyebrow: "06 / CONTACT",
    heading: "Have an Event in Mind? Let's Make It Happen.",
    supportingText:
      "Open to opportunities in event organising, event management, PR, outreach, sponsorships and collaborations.",
    email: "shouvikdatta27@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/shouvik-datta-88201827a/",
    linkedinLabel: "linkedin.com/in/shouvik-datta-88201827a",
    phone: null as string | null,
    location: "Kolkata, West Bengal, India",
    primaryCtaLabel: "Get in Touch",
    secondaryCtaLabel: "Connect on LinkedIn",
  },

  footer: {
    name: "Shouvik Datta",
    tagline: "Event Organising | PR & Outreach | Event Operations",
  },
};
