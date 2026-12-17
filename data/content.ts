export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  iconName: 'Globe' | 'Bot' | 'Layout' | 'Palette' | 'Server' | 'Cpu' | 'Users' | 'Shield';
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
    name: 'RJ GROUP',
    shortName: 'RJ GROUP',
    tagline: 'BUILDING TRUST. CREATING VALUE.',
    techLabel: 'TECH',
    slogan: 'BUILDING TRUST. CREATING VALUE.',
    subSlogan:
      'RJ GROUP delivers modern digital solutions that help businesses build a stronger online presence, automate operations, and grow digitally.',
    copyrightYear: 2026,
  },
  founder: {
    name: 'Abhay Maurya',
    title: 'Founder of RJ GROUP Technology',
    roleLabel: 'FOUNDER & LEAD ARCHITECT',
    imagePath: '/abhay-maurya.jpg',
    imageAlt: 'Abhay Maurya - Founder of RJ GROUP Technology',
    status: 'Direct Founder-Led Execution',
    bioIntro:
      "Hi, I'm Abhay Maurya, Founder of RJ GROUP. I partner with businesses and entrepreneurs to craft modern digital solutions that establish authority, automate operations, and accelerate digital growth.",
    bioPhilosophy:
      'At RJ GROUP, every digital asset is engineered with purpose. We bridge high-end visual design with production-grade web architecture and intelligent AI automation to generate measurable business value.',
    stats: [
      {
        label: 'Website Engineering',
        detail: 'Custom modern digital platforms',
      },
      {
        label: 'AI & Automation',
        detail: 'Smart workflow & client agents',
      },
      {
        label: 'UI/UX & Branding',
        detail: 'High-converting user interfaces',
      },
      {
        label: 'Partner Network',
        detail: 'Collaborative agency ecosystem',
      },
    ],
    statement:
      'We believe trust is built through uncompromising quality, transparent execution, and technology that creates genuine business value.',
  },
  contact: {
    heading: 'BUILDING TRUST. CREATING VALUE.',
    subheading:
      'Ready to elevate your online presence, automate operations, or join our partner network? Let’s start a conversation.',
    email: 'rjgrouptech@gmail.com',
    displayEmail: 'rjgrouptech@gmail.com',
    whatsapp: 'https://wa.me/919839225582?text=Hello%20RJ%20GROUP%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    whatsappLabel: 'WhatsApp Chat',
    linkedin: 'https://www.linkedin.com/in/rj-abhay-3092a2289',
    linkedinLabel: 'Abhay Maurya on LinkedIn',
    location: 'Global Remote Delivery • Headquarters in India',
    responseCommitment: 'Guaranteed direct founder response within 24 hours',
  },
  services: [
    {
      id: 'service-01',
      number: 'SERVICE 01',
      title: 'Website Design & Development',
      shortDesc:
        'Custom, fast, and conversion-focused websites engineered with modern frameworks and responsive precision.',
      fullDesc:
        'Complete end-to-end web engineering tailored to your brand identity and business objectives. We build ultra-fast, accessible, and SEO-optimized web applications with modern component architectures.',
      deliverables: [
        'Modern responsive web application architecture',
        'Mobile-first performance & speed optimization',
        'SEO-ready semantic structure & schema',
        'Clean, scalable, and maintainable codebase',
      ],
      iconName: 'Globe',
    },
    {
      id: 'service-02',
      number: 'SERVICE 02',
      title: 'AI Agents & Automation',
      shortDesc:
        'Custom conversational AI agents, smart customer support bots, and automated business workflows.',
      fullDesc:
        'Deploy 24/7 intelligent AI agents that qualify leads, handle complex customer inquiries, and automate repetitive tasks across your digital ecosystem without operational friction.',
      deliverables: [
        'Custom-trained business AI agents & bots',
        'Automated lead qualification & routing',
        '24/7 customer support automation',
        'Seamless CRM & communication integrations',
      ],
      iconName: 'Bot',
    },
    {
      id: 'service-03',
      number: 'SERVICE 03',
      title: 'Hosting & Maintenance',
      shortDesc:
        'Reliable cloud hosting setup, security hardening, domain management, and ongoing technical support.',
      fullDesc:
        'Keep your digital infrastructure running at peak performance. We manage deployment, SSL certificates, security protocols, DNS routing, and routine maintenance so you can focus entirely on growth.',
      deliverables: [
        'High-availability cloud deployment & DNS setup',
        'SSL certificates & automated security checks',
        'Continuous uptime monitoring & performance tuning',
        'Priority technical assistance & version updates',
      ],
      iconName: 'Server',
    },
    {
      id: 'service-04',
      number: 'SERVICE 04',
      title: 'Digital Solutions & UI/UX',
      shortDesc:
        'High-converting landing pages, interactive web applications, and intuitive user interfaces.',
      fullDesc:
        'User-centric digital solutions combining aesthetic distinction with frictionless usability. From high-converting landing pages to comprehensive design systems, we craft memorable customer journeys.',
      deliverables: [
        'Conversion-optimized landing page architectures',
        'Comprehensive UI/UX design systems & wireframes',
        'Interactive customer touchpoints & calculators',
        'Brand-consistent typography & iconography',
      ],
      iconName: 'Layout',
    },
    {
      id: 'service-05',
      number: 'SERVICE 05',
      title: 'Partner Network Ecosystem',
      shortDesc:
        'Collaborative partnerships for agencies, consultants, and developers with revenue share & white-label delivery.',
      fullDesc:
        'Join the RJ GROUP Partner Network. We partner with digital agencies, marketing consultants, and entrepreneurs to co-build solutions, deliver white-label engineering, and scale together.',
      deliverables: [
        'White-label website & AI agent development',
        'Attractive partner commission & revenue sharing',
        'Dedicated technical support for client pitches',
        'Co-marketing & ecosystem expansion opportunities',
      ],
      iconName: 'Palette',
    },
    {
      id: 'service-06',
      number: 'SERVICE 06',
      title: 'Digital Automation & Workflows',
      shortDesc:
        'Streamlined internal business automations connecting forms, CRMs, spreadsheets, and notification pipelines.',
      fullDesc:
        'Eliminate manual data entry and disjointed software silos. We connect your everyday business tools into seamless automated pipelines that trigger instant alerts, sync data, and save dozens of hours each week.',
      deliverables: [
        'End-to-end workflow automation pipelines',
        'Form-to-CRM & Google Sheets synchronization',
        'Real-time automated notification systems',
        'Repetitive task elimination audits',
      ],
      iconName: 'Cpu',
    },

    {
      id: 'service-07',
      number: 'SERVICE 07',
      title: 'E-commerce & Shopify Solutions',
      shortDesc: 'Professional online stores built to showcase products, simplify checkout, and support business growth.',
      fullDesc: 'We create and improve e-commerce experiences, including Shopify store setup, storefront design, product organization, payment setup guidance, and conversion-focused shopping journeys.',
      deliverables: [
        'Shopify store setup and customization',
        'Responsive product and collection pages',
        'Store navigation and checkout experience improvements',
        'Product presentation and conversion-focused design',
      ],
      iconName: 'Globe',
    },
    {
      id: 'service-08',
      number: 'SERVICE 08',
      title: 'UGC Ads & Creative Production',
      shortDesc: 'Short-form product videos, UGC-style ad creatives, and social media content for digital campaigns.',
      fullDesc: 'We help brands communicate product value through engaging UGC-style creative concepts, short-form video ads, scripts, and social media assets designed for digital platforms.',
      deliverables: [
        'UGC-style product ad concepts and scripts',
        'Short-form Reels and video ad creatives',
        'Social media campaign visuals',
        'Creative variations for testing and optimization',
      ],
      iconName: 'Palette',
    },
  ] as ServiceItem[],
  whyUs: [
    {
      title: 'Founder-Led Craftsmanship',
      description:
        'Direct collaboration with founder Abhay Maurya from architecture to deployment with zero intermediary noise.',
      metric: 'Accountability',
      iconName: 'ShieldCheck',
    },
    {
      title: 'Modern Tech Stack',
      description:
        'Engineered with modern web standards, lightweight styling, and optimized architectures for sub-second speeds.',
      metric: 'Performance',
      iconName: 'Smartphone',
    },
    {
      title: 'Practical AI Integration',
      description:
        'Real-world AI agents and automated workflows that save time, qualify leads, and create tangible business efficiency.',
      metric: 'Intelligence',
      iconName: 'Sparkles',
    },
    {
      title: 'Long-Term Partnership',
      description:
        'We build enduring digital relationships backed by continuous maintenance, security updates, and ecosystem support.',
      metric: 'Trust',
      iconName: 'Target',
    },
  ] as FeaturePillar[],
  process: [
    {
      stepNumber: 'Step 01',
      title: 'Discovery & Vision',
      tagline: 'Strategic Alignment',
      description: 'Understanding your business goals, target audience, and digital requirements.',
      activities: [
        'Core business objectives analysis',
        'Target audience & competitive review',
        'Scope definition & technical roadmap',
      ],
    },
    {
      stepNumber: 'Step 02',
      title: 'Design & Architecture',
      tagline: 'Precision Blueprinting',
      description: 'Structuring intuitive user experiences and clean component systems.',
      activities: [
        'Information architecture & wireframes',
        'High-fidelity UI/UX design mockups',
        'Component & data flow modeling',
      ],
    },
    {
      stepNumber: 'Step 03',
      title: 'Engineering & AI Build',
      tagline: 'Clean Code Execution',
      description: 'Developing high-performance code, AI agent integrations, and workflows.',
      activities: [
        'Modern responsive web development',
        'Custom AI agent training & setup',
        'Form, CRM & API integrations',
      ],
    },
    {
      stepNumber: 'Step 04',
      title: 'Testing & Deployment',
      tagline: 'Zero-Downtime Launch',
      description: 'Thorough QA testing, cloud configuration, and live production rollout.',
      activities: [
        'Cross-browser & mobile responsive QA',
        'Speed, SEO & security validation',
        'Domain & cloud hosting launch',
      ],
    },
    {
      stepNumber: 'Step 05',
      title: 'Support & Partnership',
      tagline: 'Ongoing Reliability',
      description: 'Continuous technical monitoring, updates, and collaborative growth.',
      activities: [
        'Performance & uptime monitoring',
        'Iterative feature enhancements',
        'Partner network collaboration',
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
        'A high-performance, energizing digital platform engineered for a premier fitness brand. Features class timetable navigation, trainer profiles, streamlined membership inquiries, and sub-second mobile loading.',
      image: '/projects/cl-fitness.jpg',
      highlights: [
        'Dynamic class schedule & program browser',
        'Mobile-first responsive booking flow',
        'High-impact visual identity & clean typography',
      ],
      role: 'Design & Full-Stack Development',
      technologies: ['Modern Web Architecture', 'Responsive UI', 'Performance Optimization'],
      isConcept: true,
    },
    {
      id: 'business-landing-page',
      title: 'Business SaaS Platform',
      category: 'Landing Page / SaaS',
      tagline: 'Modern landing page concept for high-growth tech enterprises.',
      description:
        'A conversion-focused SaaS landing page designed for clarity and authority. Features clean value proposition sections, interactive feature showcases, and friction-free call-to-actions.',
      image: '/projects/business-landing.jpg',
      highlights: [
        'Optimized visual reading flow & trust markers',
        'Interactive feature inspection cards',
        'Integrated lead capture mechanism',
      ],
      role: 'UI/UX Design & Frontend Development',
      technologies: ['Tailwind CSS', 'Conversion Architecture', 'Responsive Layout'],
      isConcept: true,
    },
    {
      id: 'restaurant-website',
      title: 'Artisan Culinary Hub',
      category: 'Brand Experience / Hospitality',
      tagline: 'Modern culinary website concept with interactive menu.',
      description:
        'An elegant digital dining destination built to showcase culinary craft. Features an interactive categorized digital menu, reservation inquiry flow, location mapping, and refined typographic styling.',
      image: '/projects/restaurant-concept.jpg',
      highlights: [
        'Interactive categorized digital menu',
        'Seamless reservation inquiry interface',
        'Rich presentation with mobile optimization',
      ],
      role: 'Brand Experience & Web Development',
      technologies: ['Next.js Architecture', 'Interactive Menu UI', 'Mobile Optimization'],
      isConcept: true,
    },
    {
      id: 'ai-client-finder',
      title: 'AI Agent & Lead Automation',
      category: 'AI Automation / Web App',
      tagline: 'AI-powered business lead discovery & automated qualification.',
      description:
        'An intelligent automation workflow concept that assists businesses in identifying and qualifying prospective clients. Uses smart filtering and AI synthesis to streamline outreach pipelines.',
      image: '/projects/ai-client-finder.jpg',
      highlights: [
        'Automated business criteria matching',
        'Smart data summary generation',
        'Workflow-ready lead routing architecture',
      ],
      role: 'AI Workflow Design & Development',
      technologies: ['AI Agents', 'Automation Workflows', 'Dashboard Interface'],
      isConcept: true,
    },
  ] as PortfolioItem[],
  capabilities: [
    { name: 'Custom Web Development', category: 'Engineering' },
    { name: 'AI Agents & Automation', category: 'Intelligence' },
    { name: 'UI/UX & Design Systems', category: 'Design' },
    { name: 'Hosting & Maintenance', category: 'Cloud' },
    { name: 'Partner Network Delivery', category: 'Ecosystem' },
    { name: 'Conversion Optimization', category: 'Growth' },
    { name: 'Business Workflow Automation', category: 'Operations' },
  ],
  navLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Process', href: '#process' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Partner Network', href: '#partner-network' },
    { label: 'Contact', href: '#contact' },
  ],
};

