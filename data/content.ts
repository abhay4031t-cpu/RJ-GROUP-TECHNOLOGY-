export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  iconName: 'Globe' | 'Bot' | 'Layout' | 'Palette' | 'Server' | 'Cpu';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  role: string;
  technologies: string[];
  isConcept?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
  activities: string[];
}

export interface FeaturePillar {
  title: string;
  description: string;
  metric: string;
  iconName: 'ShieldCheck' | 'Smartphone' | 'Sparkles' | 'Target';
}

export const SITE_DATA = {
  company: {
    name: 'RJ GROUP Technology',
    shortName: 'RJ GROUP',
    tagline: 'TECHNOLOGY',
    slogan: 'Building Digital Experiences That Move Businesses Forward.',
    subSlogan:
      'Modern websites, AI-powered solutions and digital experiences designed to help businesses grow.',
    copyrightYear: 2026,
  },
  founder: {
    name: 'Abhay Maurya',
    title: 'Founder of RJ GROUP Technology',
    roleLabel: 'FOUNDER',
    imagePath: '/abhay-maurya.jpg',
    imageAlt: 'Abhay Maurya - Founder of RJ GROUP Technology',
    status: 'Available for Select Client Projects',
    bioIntro:
      "Hi, I'm Abhay Maurya, Founder of RJ GROUP Technology. I work with businesses and entrepreneurs to build modern digital experiences that look professional, perform well and help turn visitors into customers.",
    bioPhilosophy:
      'I focus on practical digital solutions rather than just attractive designs. Every website, AI tool, and digital workflow is engineered with clear business intent—delivering speed, accessibility, and measurable value for your brand.',
    stats: [
      {
        label: 'Websites',
        detail: 'Custom digital experiences',
      },
      {
        label: 'AI Solutions',
        detail: 'Business automation',
      },
      {
        label: 'Design',
        detail: 'Modern UI/UX',
      },
      {
        label: 'Support',
        detail: 'Ongoing digital assistance',
      },
    ],
    statement:
      'I believe every business deserves a digital presence that represents the quality of what it offers.',
  },
  contact: {
    heading: "LET'S BUILD SOMETHING GREAT.",
    subheading:
      'Have an idea, business or project that needs a better digital presence? Let\'s talk.',
    email: 'RJGROUPTECH@gmail.com',
    displayEmail: 'RJGROUPTECH@gmail.com',
    whatsapp: 'https://wa.me/?text=Hello%20Abhay%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20RJ%20GROUP%20Technology',
    whatsappLabel: 'WhatsApp Chat',
    linkedin: 'https://www.linkedin.com/in/rj-abhay-3092a2289',
    linkedinLabel: 'Abhay Maurya on LinkedIn',
    location: 'Available Worldwide • Remote & Consultative',
    responseCommitment: 'Inquiries answered within 24 business hours',
  },
  services: [
    {
      id: 'service-01',
      number: 'SERVICE 01',
      title: 'Website Design & Development',
      shortDesc:
        'Create modern, responsive and professional websites for businesses, personal brands, startups and entrepreneurs.',
      fullDesc:
        'End-to-end custom website creation tailored to your exact business goals. Built with modern web standards, lightning-fast loading speeds, clean semantic code, and seamless responsiveness across all screen sizes.',
      deliverables: [
        'Custom responsive web architecture',
        'Mobile-first performance optimization',
        'SEO-ready semantic structure',
        'Clean, maintainable codebase',
      ],
      iconName: 'Globe',
    },
    {
      id: 'service-02',
      number: 'SERVICE 02',
      title: 'AI Agents',
      shortDesc:
        'Build AI-powered assistants and automation solutions that can help businesses handle customer questions, lead generation and repetitive tasks.',
      fullDesc:
        'Deploy intelligent, custom-trained AI agents and conversational interfaces that operate 24/7. Enhance your customer engagement, automate lead qualification, and resolve customer support queries instantly.',
      deliverables: [
        'Custom conversational AI assistants',
        'Automated customer inquiry handling',
        'Intelligent lead qualification bots',
        'Seamless integration with your digital presence',
      ],
      iconName: 'Bot',
    },
    {
      id: 'service-03',
      number: 'SERVICE 03',
      title: 'Landing Pages',
      shortDesc:
        'High-converting landing pages designed for products, services, campaigns and businesses.',
      fullDesc:
        'Focused, purpose-built landing pages designed to capture attention and convert traffic. Every visual element, typography hierarchy, and call-to-action is structured around persuasive clarity and frictionless user journeys.',
      deliverables: [
        'Conversion-optimized layout structure',
        'Clear value proposition hierarchy',
        'A/B testing-friendly components',
        'Fast lead capture & inquiry forms',
      ],
      iconName: 'Layout',
    },
    {
      id: 'service-04',
      number: 'SERVICE 04',
      title: 'UI/UX Design',
      shortDesc:
        'Clean and intuitive user interfaces designed around usability, branding and customer experience.',
      fullDesc:
        'User-centric interface design that combines visual elegance with effortless usability. From wireframes to refined high-fidelity layouts, every screen is crafted to provide a trustworthy and memorable customer experience.',
      deliverables: [
        'Design systems and component libraries',
        'Interactive prototypes & wireframes',
        'Brand-consistent typography & iconography',
        'Intuitive user journey mapping',
      ],
      iconName: 'Palette',
    },
    {
      id: 'service-05',
      number: 'SERVICE 05',
      title: 'Hosting & Website Support',
      shortDesc:
        'Help with website deployment, hosting setup, updates and basic ongoing maintenance.',
      fullDesc:
        'Reliable deployment and ongoing technical assistance so your digital presence remains secure, fast, and constantly up-to-date without technical stress or downtime.',
      deliverables: [
        'Cloud hosting configuration & DNS setup',
        'SSL certificates & security safeguards',
        'Content updates & performance audits',
        'Ongoing technical troubleshooting',
      ],
      iconName: 'Server',
    },
    {
      id: 'service-06',
      number: 'SERVICE 06',
      title: 'Digital Automation',
      shortDesc:
        'Use modern tools and AI to simplify repetitive business processes and improve efficiency.',
      fullDesc:
        'Streamline your internal workflows by connecting disjointed software, automating routine data entry, routing inquiries directly to your team, and freeing up your focus for high-value business growth.',
      deliverables: [
        'Workflow automation pipelines',
        'Form-to-CRM / Spreadsheet integrations',
        'Automated notification systems',
        'Repetitive task reduction protocols',
      ],
      iconName: 'Cpu',
    },
  ] as ServiceItem[],
  whyUs: [
    {
      title: 'Professional Design',
      description:
        'Modern visual design created to make businesses look credible online.',
      metric: 'Credibility',
      iconName: 'ShieldCheck',
    },
    {
      title: 'Mobile First',
      description:
        'Websites should work beautifully on phones, tablets and desktops.',
      metric: 'Responsiveness',
      iconName: 'Smartphone',
    },
    {
      title: 'AI-Powered',
      description:
        'Use modern AI technology to automate tasks and create smarter customer experiences.',
      metric: 'Intelligence',
      iconName: 'Sparkles',
    },
    {
      title: 'Business Focused',
      description:
        'Every design decision should have a purpose: better communication, stronger branding and more opportunities.',
      metric: 'Results',
      iconName: 'Target',
    },
  ] as FeaturePillar[],
  process: [
    {
      stepNumber: 'Step 01',
      title: 'Discover',
      tagline: 'Understanding your vision',
      description: 'Understand your business, audience and goals.',
      activities: [
        'Business objectives alignment',
        'Target audience analysis',
        'Core requirements & feature scoping',
      ],
    },
    {
      stepNumber: 'Step 02',
      title: 'Plan',
      tagline: 'Architecting the foundation',
      description: 'Create the structure, user experience and project direction.',
      activities: [
        'Information architecture & sitemap',
        'User experience wireframing',
        'Content strategy & technical stack roadmap',
      ],
    },
    {
      stepNumber: 'Step 03',
      title: 'Build',
      tagline: 'Engineering with precision',
      description: 'Design and develop the website or digital solution.',
      activities: [
        'High-fidelity UI design',
        'Modern responsive code development',
        'AI agents & interactive workflow setup',
      ],
    },
    {
      stepNumber: 'Step 04',
      title: 'Launch',
      tagline: 'Deployment & verification',
      description: 'Deploy the final project and make it ready for customers.',
      activities: [
        'Domain & hosting configuration',
        'Cross-device quality assurance testing',
        'Go-live execution & search index readiness',
      ],
    },
    {
      stepNumber: 'Step 05',
      title: 'Support',
      tagline: 'Continuous reliability',
      description: 'Provide updates and digital support when needed.',
      activities: [
        'Performance monitoring',
        'Feature updates & iterations',
        'Ongoing technical advisory',
      ],
    },
  ] as ProcessStep[],
  portfolio: [
    {
      id: 'cl-fitness',
      title: 'CL FITNESS',
      category: 'Web Development / Fitness',
      tagline: 'Professional gym and fitness training digital presence.',
      description:
        'A high-contrast, energizing digital platform engineered for a fitness brand. Features class timetable navigation, trainer profiles, streamlined membership inquiries, and fast mobile loading.',
      image: '/projects/cl-fitness.jpg',
      highlights: [
        'Dynamic class schedule browser',
        'Mobile-first responsive booking flow',
        'High-impact visual identity & typography',
      ],
      role: 'Design & Full-Stack Development',
      technologies: ['Modern Web Architecture', 'Responsive UI', 'Performance Optimization'],
      isConcept: true,
    },
    {
      id: 'business-landing-page',
      title: 'Business Landing Page',
      category: 'Landing Page / SaaS',
      tagline: 'Modern landing page concept for high-growth businesses.',
      description:
        'A conversion-focused landing page template designed for clarity and authority. Features clean value proposition sections, interactive feature showcases, and structured call-to-actions.',
      image: '/projects/business-landing.jpg',
      highlights: [
        'Optimized visual reading flow',
        'Interactive feature inspection blocks',
        'Integrated lead capture mechanism',
      ],
      role: 'UI/UX Design & Frontend Development',
      technologies: ['Tailwind CSS', 'Conversion Architecture', 'Responsive Layout'],
      isConcept: true,
    },
    {
      id: 'restaurant-website',
      title: 'Restaurant Website',
      category: 'Brand Experience / Hospitality',
      tagline: 'Modern restaurant website concept with interactive menu.',
      description:
        'An elegant digital dining destination built to showcase culinary identity. Features an interactive digital menu, reservation inquiry flow, location mapping, and refined typographic styling.',
      image: '/projects/restaurant-concept.jpg',
      highlights: [
        'Interactive categorized digital menu',
        'Seamless reservation inquiry interface',
        'Rich photography presentation',
      ],
      role: 'Brand Experience & Web Development',
      technologies: ['Next.js Architecture', 'Interactive Menu UI', 'Mobile Optimization'],
      isConcept: true,
    },
    {
      id: 'ai-client-finder',
      title: 'AI Client Finder',
      category: 'AI Automation / Web App',
      tagline: 'AI-powered business lead discovery & qualification project.',
      description:
        'An intelligent automation workflow concept that assists businesses in identifying and qualifying prospective clients. Uses smart filtering and data synthesis to streamline outreach pipelines.',
      image: '/projects/ai-client-finder.jpg',
      highlights: [
        'Automated business criteria matching',
        'Smart data summary generation',
        'Workflow-ready lead export architecture',
      ],
      role: 'AI Workflow Design & Development',
      technologies: ['AI Agents', 'Automation Workflows', 'Dashboard Interface'],
      isConcept: true,
    },
  ] as PortfolioItem[],
  capabilities: [
    { name: 'Modern Web Development', category: 'Engineering' },
    { name: 'Responsive Design', category: 'Layout' },
    { name: 'AI Integration', category: 'Intelligence' },
    { name: 'Business Automation', category: 'Efficiency' },
    { name: 'Website Deployment', category: 'DevOps' },
    { name: 'UI/UX Design', category: 'Experience' },
    { name: 'Digital Strategy', category: 'Consulting' },
  ],
  navLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why RJ GROUP', href: '#why-us' },
    { label: 'Process', href: '#process' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ],
};
