export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  subtitle?: string;
  roles: {
    title: string;
    duration: string;
  }[];
  duration: string;
  location?: string;
  workMode?: string;
  isCurrent?: boolean;
  isFeatured?: boolean;
  logoSrc: string | null;
  monogram: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface CapabilityItem {
  id: string;
  number: string;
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
  shortName: string;
  degree: string;
  programme: string;
  duration?: string;
  gradeLabel: string;
  gradeValue: string;
  logoSrc: string | null;
  monogram: string;
  notes: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  focusTag: string;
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
    location: "Kolkata, West Bengal, India",
    shortLocation: "Kolkata, India",
    currentLeadershipBadge: "PR & Outreach Lead · Code Crafters",
    /**
     * Replace `null` with `"/images/profile.jpg"` after placing your cropped
     * profile photograph in `public/images/profile.jpg`.
     */
    photoSrc: "/images/profile.jpg" as string | null,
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
    eyebrow: "01 / ABOUT ME",
    heading: "More Than Just Organisation. It's About Creating Experiences.",
    paragraphs: [
      "I am a Computer Science Engineering student with academic experience at Brainware University and the IIT Madras BS Degree Programme. Alongside my academics, I have actively participated in student communities and organisational teams, taking responsibilities in public relations, outreach, sponsorships, social media management and management operations.",
      "I am interested in planning, coordinating and executing impactful events. I enjoy bringing people together, managing responsibilities, coordinating teams and building meaningful collaborations. My goal is to develop my career in event management, event operations, public relations and event coordination.",
    ],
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
    eyebrow: "02 / WHAT I BRING TO THE TABLE",
    heading: "Core Organisational Capabilities",
    subheading:
      "Practical skills developed through active leadership, student community building, and operational coordination.",
    items: [
      {
        id: "event-planning",
        number: "01",
        title: "Event Planning & Coordination",
        description:
          "Planning activities, coordinating responsibilities and supporting smooth execution.",
        icon: "calendar",
      },
      {
        id: "public-relations",
        number: "02",
        title: "Public Relations",
        description:
          "Professional communication, relationship building and maintaining external connections.",
        icon: "megaphone",
      },
      {
        id: "sponsorship-partnerships",
        number: "03",
        title: "Sponsorship & Partnerships",
        description:
          "Outreach, sponsorship communication and supporting partnership development.",
        icon: "handshake",
      },
      {
        id: "team-management",
        number: "04",
        title: "Team Management",
        description:
          "Working with different teams and coordinating responsibilities.",
        icon: "users",
      },
      {
        id: "social-media",
        number: "05",
        title: "Social Media & Promotion",
        description:
          "Managing social media activities, digital communication and promotional efforts.",
        icon: "share",
      },
      {
        id: "event-operations",
        number: "06",
        title: "Event Operations",
        description:
          "Supporting operational planning, coordination and internal management processes.",
        icon: "clipboard",
      },
    ] satisfies CapabilityItem[],
  },

  experience: {
    eyebrow: "03 / EXPERIENCE & LEADERSHIP",
    heading: "Leadership & Organisational Track Record",
    subheading:
      "Hands-on experience across student societies, outreach teams, sponsorship coordination, and management operations.",
    items: [
      {
        id: "code-crafters",
        organisation: "Code Crafters – IIT MADRAS BS Degree",
        subtitle: "Current Leadership Role",
        roles: [
          { title: "PR & Outreach Lead", duration: "April 2025 – Present" },
          { title: "Sponsorship Team", duration: "April 2025 – Present" },
        ],
        duration: "April 2025 – Present",
        isCurrent: true,
        isFeatured: true,
        /** Drop cropped org logo in `public/images/orgs/code-crafters.png` and set path here */
        logoSrc: null,
        monogram: "CC",
        summary:
          "Leading external communication, community outreach, and sponsorship coordination while collaborating across teams to support organisational initiatives.",
        responsibilities: [
          "Public relations and external communication.",
          "Outreach and community engagement.",
          "Sponsorship-related coordination.",
          "Building connections and supporting collaborations.",
          "Team coordination and organisational activities.",
        ],
        tags: ["PR & Outreach Lead", "Sponsorships", "Leadership"],
      },
      {
        id: "bharat-gaming-news",
        organisation: "Bharat Gaming News",
        subtitle: "Operations & Coordination",
        roles: [
          { title: "Management Intern", duration: "October 2025 – January 2026" },
        ],
        duration: "October 2025 – January 2026",
        location: "Barasat, West Bengal, India",
        workMode: "Hybrid",
        isFeatured: true,
        /** Drop cropped org logo in `public/images/orgs/bharat-gaming-news.png` and set path here */
        logoSrc: null,
        monogram: "BG",
        summary:
          "As a Management Intern at Bharat Gaming News, I actively participated in planning, organising and managing internal processes. I helped coordinate events, supported cross-team communication and contributed to organisational activities.",
        responsibilities: [
          "Management and coordination.",
          "Event planning support.",
          "Internal operations.",
          "Cross-team communication.",
          "Organisational support.",
        ],
        tags: ["Management Intern", "Event Planning Support", "Operations"],
      },
      {
        id: "avasya-society",
        organisation: "AVASYA Society",
        subtitle: "Outreach & Digital Communications",
        roles: [
          { title: "PR & Outreach Core", duration: "March 2025 – November 2025" },
          {
            title: "Social Media Manager",
            duration: "March 2025 – September 2025",
          },
        ],
        duration: "March 2025 – November 2025",
        isFeatured: true,
        /** Drop cropped org logo in `public/images/orgs/avasya.png` and set path here */
        logoSrc: null,
        monogram: "AV",
        summary:
          "Drove public relations, external outreach, social media management, and active community engagement across society initiatives.",
        responsibilities: [
          "Public relations and outreach coordination.",
          "Social media management and digital promotional efforts.",
          "Community engagement and communication support.",
        ],
        tags: ["PR & Outreach Core", "Social Media Manager", "Community"],
      },
      {
        id: "rasor",
        organisation: "RaSoR – Ramanujan Society of Research",
        roles: [
          {
            title: "PR and Outreach Core",
            duration: "June 2025 – September 2025",
          },
        ],
        duration: "June 2025 – September 2025",
        /** Drop cropped org logo in `public/images/orgs/rasor.png` and set path here */
        logoSrc: null,
        monogram: "RS",
        summary:
          "Focused on clear communication, external outreach, and fostering engagement within an academic research community.",
        responsibilities: [
          "Communication and outreach within an academic research community.",
          "Supporting member and community engagement.",
        ],
        tags: ["PR & Outreach Core", "Academic Community"],
      },
      {
        id: "iris-society",
        organisation: "IRIS Society",
        roles: [
          {
            title: "Sponsorship & Outreach Core",
            duration: "April 2025 – June 2025",
          },
        ],
        duration: "April 2025 – June 2025",
        /** Drop cropped org logo in `public/images/orgs/iris.png` and set path here */
        logoSrc: null,
        monogram: "IR",
        summary:
          "Supported sponsorship outreach, external communication, and collaborative initiatives for the society.",
        responsibilities: [
          "Sponsorship outreach and partner communication.",
          "Collaboration and external coordination support.",
        ],
        tags: ["Sponsorship & Outreach Core", "Partnerships"],
      },
    ] satisfies ExperienceItem[],
  },

  education: {
    eyebrow: "04 / EDUCATION",
    heading: "Academic Foundation",
    subheading:
      "Combining analytical rigor from Computer Science & Data Science with hands-on organisational leadership.",
    items: [
      {
        id: "iitm",
        institution: "Indian Institute of Technology Madras",
        shortName: "IIT Madras",
        degree: "Bachelor of Science – BS",
        programme: "Data Science and Applications",
        gradeLabel: "Grade",
        gradeValue: "8.0",
        logoSrc: null,
        monogram: "IITM",
        notes:
          "Active student community contributor and PR & Outreach Lead at Code Crafters.",
      },
      {
        id: "brainware",
        institution: "Brainware University",
        shortName: "Brainware University",
        degree: "Bachelor of Technology",
        programme: "Computer Science and Engineering",
        duration: "August 2024 – August 2028",
        gradeLabel: "Current Grade",
        gradeValue: "9.21",
        logoSrc: null,
        monogram: "BWU",
        notes:
          "Pursuing B.Tech in CSE alongside active participation in student societies and management internships.",
      },
    ] satisfies EducationItem[],
  },

  approach: {
    eyebrow: "05 / WORKING APPROACH",
    heading: "How I Approach Every Event",
    subheading:
      "A structured four-stage framework from initial brief to on-ground execution.",
    steps: [
      {
        step: "01",
        title: "Understand",
        description:
          "Understanding the event's objectives, audience and requirements.",
        focusTag: "Clarity & Alignment",
      },
      {
        step: "02",
        title: "Plan",
        description:
          "Organising tasks, timelines, responsibilities and communication.",
        focusTag: "Structure & Timelines",
      },
      {
        step: "03",
        title: "Coordinate",
        description:
          "Working with people, teams, partners and stakeholders.",
        focusTag: "Teams & Stakeholders",
      },
      {
        step: "04",
        title: "Execute",
        description:
          "Supporting smooth operations and delivering a successful experience.",
        focusTag: "Delivery & Experience",
      },
    ] satisfies ApproachStep[],
  },

  contact: {
    eyebrow: "06 / LET'S COLLABORATE",
    heading: "Have an Event in Mind? Let's Make It Happen.",
    supportingText:
      "Open to opportunities in event organising, event management, PR, outreach, sponsorships and collaborations.",
    /**
     * Update with your real email address, LinkedIn URL, and optional phone number.
     * Keep `phone` as `null` unless you wish to display a phone number publicly.
     */
    email: "shouvikdatta27@gmail.com",
    emailIsPlaceholder: false,
    linkedinUrl: "https://www.linkedin.com/in/shouvik-datta-88201827a/",
    linkedinLabel: "linkedin.com/in/shouvik-datta-88201827a",
    linkedinIsPlaceholder: false,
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

