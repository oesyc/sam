/* ============================================================
   EDIT YOUR CONTENT HERE. Everything on the site comes from this file.
   ============================================================ */

export const PROFILE = {
  name: 'Ahtasham Akhtar',
  role: 'Full Stack Developer',
  available: 'Available for freelance work',
  intro:
    'Clean code, smooth motion, zero bloat. I build fast, high-performance web products that feel as good as they look.',
};

export const CONTACT = {
  email: 'your-email@example.com', // <-- put your real email
  whatsapp: '', // digits only with country code, e.g. 923001234567
  github: '', // e.g. https://github.com/yourname
  linkedin: '', // e.g. https://linkedin.com/in/yourname
  location: 'Pakistan',
};

export const STATS = [
  { k: '4', v: 'Featured projects' },
  { k: '6', v: 'Core services' },
  { k: '7–60', v: 'Days typical delivery' },
  { k: 'Full', v: 'Stack, end to end' },
];

export const SERVICES = [
  {
    icon: 'globe',
    title: 'WordPress Development',
    text: 'Custom WordPress themes and plugins. Fast, secure and SEO-optimized solutions.',
    tags: ['WordPress', 'PHP', 'MySQL'],
    c: ['#7c5cff', '#a78bfa'],
  },
  {
    icon: 'rocket',
    title: 'Next.js Applications',
    text: 'Modern server-side rendered React applications with lightning-fast performance and excellent SEO.',
    tags: ['Next.js', 'React', 'TypeScript'],
    c: ['#22d3ee', '#3b82f6'],
  },
  {
    icon: 'database',
    title: 'Laravel Backend',
    text: 'Robust backend APIs and web applications with scalable architecture and clean code.',
    tags: ['Laravel', 'PHP', 'MySQL'],
    c: ['#ec4899', '#f97316'],
  },
  {
    icon: 'code',
    title: 'React Development',
    text: 'Interactive user interfaces and single-page applications with a component-based modern architecture.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    c: ['#34d399', '#22d3ee'],
  },
  {
    icon: 'layers',
    title: 'Full Stack Development',
    text: 'End-to-end web solutions: complete development services from frontend to backend.',
    tags: ['MERN', 'LAMP', 'JAMstack'],
    c: ['#a78bfa', '#ec4899'],
  },
  {
    icon: 'zap',
    title: 'API Integration',
    text: 'Third-party API integrations and custom API development with RESTful and GraphQL solutions.',
    tags: ['REST', 'GraphQL', 'WebSockets'],
    c: ['#f59e0b', '#ef4444'],
  },
];

export const STACK = [
  { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F'] },
  { group: 'Backend', items: ['Laravel', 'PHP', 'Node.js', 'REST', 'GraphQL', 'WebSockets'] },
  { group: 'Data & Cloud', items: ['MySQL', 'MongoDB', 'Redis', 'AWS'] },
  { group: 'CMS & Commerce', items: ['WordPress', 'WooCommerce', 'Shopify API', 'Stripe / PayPal'] },
];

/* To use real screenshots: put files in /public/projects and set
   image: '/projects/oesyc.png'   (card cover)
   images: ['/projects/oesyc-1.png', ...]   (gallery on the project page)  */
export const PROJECTS = [
  {
    slug: 'oesyc-task-management',
    short: 'Oesyc',
    title: 'Oesyc – Task Management System',
    subtitle: 'Trello Clone for Visual Teams',
    category: 'Visual Project Management Tool',
    tagline:
      'A modern project and task management platform built for collaboration, real-time updates, and visual workflows, inspired by Trello.',
    blurb: 'Trello-style boards with real-time collaboration, drag & drop and built-in video calls.',
    investment: '$1000 - $2500',
    duration: '7 - 30 Days',
    industryLabel: 'Industry',
    industry: 'Event Planning & Task Management',
    about: [],
    featuresTitle: 'Platform Features',
    featuresText: 'Built for simplicity, collaboration, and productivity.',
    features: [
      { icon: 'grid', title: 'Kanban Board Management', text: 'Create and manage multiple project boards to visualize your workflow effectively.' },
      { icon: 'list', title: 'Custom Lists & Tasks', text: 'Add lists to define project stages and create detailed task cards for better organization.' },
      { icon: 'users', title: 'Real-Time Collaboration', text: 'Invite team members, assign tasks, and update boards together in real time.' },
      { icon: 'video', title: 'Built-in Video Calling', text: 'Communicate instantly with your team through integrated video conferencing.' },
      { icon: 'move', title: 'Drag & Drop Functionality', text: 'Rearrange cards easily across different lists to reflect task progress.' },
      { icon: 'calendar', title: 'Task Scheduling', text: 'Set due dates, reminders, and visualize project timelines in one place.' },
      { icon: 'timer', title: 'Progress Tracking', text: 'Monitor project completion rate and identify workflow bottlenecks visually.' },
      { icon: 'bar', title: 'Analytics Dashboard', text: 'Gain insights into productivity metrics and project performance trends.' },
      { icon: 'check', title: 'Agile Project Ready', text: 'Perfect for agile teams: sprint boards, progress labels, and workflow flexibility.' },
    ],
    stack: [],
    ctaTitle: 'Start Managing Projects Visually with Oesyc',
    ctaText: 'Simplify your team workflows, track progress, and collaborate visually, all in one place.',
    accent: ['#7c3aed', '#2563eb'],
    art: 'kanban',
    image: null,
    images: [],
  },
  {
    slug: 'sm-digital-core',
    short: 'SM Digital Core',
    title: 'SM Digital Core',
    subtitle: 'E-commerce Store Management',
    category: 'E-commerce Management Platform',
    tagline:
      'A unified dashboard for managing, syncing, and optimizing your Shopify and WooCommerce stores effortlessly.',
    blurb: 'One dashboard to sync, price and bulk-upload products across Shopify and WooCommerce.',
    investment: '$800 - $1000',
    duration: '7 - 30 Days',
    industryLabel: 'Industry',
    industry: 'E-commerce',
    about: [
      'SM Digital Core is a comprehensive web-based system that allows e-commerce professionals to manage Shopify and WooCommerce stores from a single, intuitive dashboard.',
      'It helps automate product uploads, pricing management, and bulk synchronization, saving time while ensuring data accuracy across multiple storefronts.',
    ],
    featuresTitle: 'Platform Features',
    featuresText: 'Powerful tools designed to simplify your e-commerce operations.',
    features: [
      { icon: 'globe', title: 'API Integration with Shopify & WordPress', text: 'Connect and synchronize your Shopify or WooCommerce stores securely via API for centralized management and automation.' },
      { icon: 'file', title: 'Bulk Product Management via CSV', text: 'Upload CSV files with multiple products, automatically process data, and filter products based on pricing or stock levels.' },
      { icon: 'sliders', title: 'Retail Price Customization', text: 'Edit and adjust product pricing directly from the dashboard before finalizing updates to your connected stores.' },
      { icon: 'upload', title: 'Automated Bulk Upload', text: 'Instantly push product updates or uploads in bulk to your connected Shopify or WooCommerce stores with one click.' },
      { icon: 'bar', title: 'Sales & Product Analytics', text: 'Access detailed insights on product performance, pricing trends, and category-based sales data in real time.' },
      { icon: 'refresh', title: 'Smart Inventory Sync', text: 'Maintain consistent inventory across multiple platforms using automated sync for stock and pricing data.' },
      { icon: 'shield', title: 'Data Security & Compliance', text: 'Industry-grade encryption, GDPR compliance, and role-based access ensure all e-commerce data stays secure.' },
      { icon: 'check', title: 'Product Validation Engine', text: 'Automatically identify duplicate, low-margin, or missing-attribute products before publishing them to your stores.' },
      { icon: 'zap', title: 'Performance Automation', text: 'Scheduled syncs, automated updates, and error handling minimize manual work and maximize business efficiency.' },
    ],
    stack: [
      ['Shopify API', 'Integration'], ['WooCommerce API', 'Integration'], ['Next.js / React', 'Frontend'], ['Node.js', 'Backend'],
      ['MongoDB', 'Database'], ['AWS Cloud', 'Hosting'], ['CSV Parser', 'Automation'], ['Stripe / PayPal', 'Payments'],
    ],
    ctaTitle: 'Start Managing Your Stores Smarter',
    ctaText: 'Launch SM Digital Core and take control of all your e-commerce operations from one intelligent dashboard.',
    accent: ['#0ea5e9', '#6366f1'],
    art: 'table',
    image: null,
    images: [],
  },
  {
    slug: 'airline-b2b-ticket-portal',
    short: 'Airline B2B Ticket Portal',
    title: 'Airline B2B Ticket Portal',
    subtitle: '',
    category: 'Travel & Aviation Technology',
    tagline: 'Complete White-Label Flight Booking Platform for Travel Agencies & Corporate Clients.',
    blurb: 'White-label flight booking platform with GDS integration for agencies and corporate clients.',
    investment: '$2,500 - $5,000',
    duration: '30 - 60 Days',
    industryLabel: 'Sector',
    industry: 'Travel & Tourism',
    durationLabel: 'Timeline',
    about: [
      'The Airline B2B Ticket Portal is a comprehensive, white-label flight booking platform designed exclusively for travel agencies, tour operators, and corporate travel managers. Built with cutting-edge technology and integrated with major Global Distribution Systems (GDS) like Amadeus, Sabre, and Travelport.',
      'The platform enables businesses to search, compare, and book flights from 500+ airlines worldwide, manage their sub-agents network, process payments securely, and generate detailed reports, all from a single, powerful dashboard.',
    ],
    featuresTitle: 'Platform Features',
    featuresText: 'Everything a travel business needs, in one portal.',
    features: [
      { icon: 'plane', title: 'Real-Time Flight Booking', text: 'Access to multiple airlines inventory with real-time availability, instant booking confirmation, and automated ticketing from global distribution systems (GDS).' },
      { icon: 'card', title: 'Multi-Payment Gateway', text: 'Secure payment processing with multiple payment options including credit cards, bank transfers, digital wallets, and deferred payment terms for trusted agents.' },
      { icon: 'users', title: 'Agent Management System', text: 'Comprehensive sub-agent management with hierarchical commission structures, credit limits, performance tracking, and automated settlements.' },
      { icon: 'wallet', title: 'Wallet & Credit System', text: 'Built-in wallet functionality for quick bookings, flexible credit lines, automated top-ups, transaction history, and instant balance updates.' },
      { icon: 'bar', title: 'Advanced Reporting', text: 'Detailed sales reports, profit margin analysis, booking trends, agent performance metrics, and customizable dashboard with real-time analytics.' },
      { icon: 'file', title: 'Ticket Management', text: 'Complete PNR management, ticket modifications, cancellations, refund processing, void tickets, reissue functionality, and automated e-ticket generation.' },
      { icon: 'globe', title: 'Multi-Currency Support', text: 'Support for 150+ currencies with real-time exchange rates, automatic currency conversion, and multi-language interface for global operations.' },
      { icon: 'shield', title: 'Security & Compliance', text: 'Bank-level encryption, PCI-DSS compliance, two-factor authentication, role-based access control, and comprehensive audit logs for all transactions.' },
      { icon: 'bell', title: 'Automated Notifications', text: 'Real-time SMS and email alerts for bookings, payment confirmations, flight updates, schedule changes, cancellations, and promotional offers.' },
    ],
    stack: [
      ['Amadeus GDS', 'Flight Inventory'], ['React / Next.js', 'Frontend'], ['Node.js', 'Backend'], ['MongoDB', 'Database'],
      ['Stripe / PayPal', 'Payments'], ['AWS Cloud', 'Hosting'], ['Redis Cache', 'Performance'], ['REST API', 'Integration'],
    ],
    ctaTitle: 'Launch Your Travel Business Today',
    ctaText: 'Get your own branded B2B flight booking portal and start selling tickets globally.',
    accent: ['#0d9488', '#3b82f6'],
    art: 'flight',
    image: null,
    images: [],
  },
  {
    slug: 'zkb-vehicle-management',
    short: 'ZKB Vehicle Management',
    title: 'ZKB Vehicle Management System',
    subtitle: '',
    category: 'Construction & Logistics',
    tagline: 'Complete Fleet & Logistics Tracking Solution for National Highway Authority Projects.',
    blurb: 'Fleet and logistics tracking for dumper trucks on National Highway Authority projects.',
    investment: '$800 - $1,000',
    duration: '7-30 Days',
    industryLabel: 'Sector',
    industry: 'Construction',
    aboutTitle: 'About The Project',
    about: [
      'ZKB Vehicle Management System is a custom-built web application designed specifically for managing construction vehicle operations under the National Highway Authority projects. This system is tailored to track and maintain complete records of dumper trucks and other vehicles used for transporting construction materials.',
    ],
    featuresTitle: 'Key Features',
    featuresText: 'Powerful tools designed to streamline your fleet management operations.',
    features: [
      { icon: 'truck', title: 'Trip Management', text: 'Records the number of trips (rounds) each vehicle makes daily, including pick-up and drop-off details of construction materials.' },
      { icon: 'layers', title: 'Material Tracking', text: 'Maintains detailed logs of materials transported such as gravel, sand, cement, etc., along with quantity and source/destination information.' },
      { icon: 'fuel', title: 'Fuel Consumption Monitoring', text: 'Tracks daily diesel usage per vehicle, helping to monitor fuel efficiency and reduce wastage.' },
      { icon: 'wrench', title: 'Maintenance Records', text: 'Keeps a complete history of vehicle repairs, servicing schedules, and parts replacements to ensure smooth operation and prevent breakdowns.' },
      { icon: 'bar', title: 'Monthly Reporting', text: 'Auto-generates monthly reports covering vehicle performance, trip count, fuel consumption, and maintenance summaries for management review.' },
      { icon: 'user', title: 'Driver & Vehicle Profiles', text: 'Stores essential information for each vehicle and its assigned driver, including registration, insurance, and license details.' },
    ],
    stack: [],
    ctaTitle: 'Ready to Transform Your Fleet?',
    ctaText: "Let's build a custom solution tailored to your business needs.",
    accent: ['#d97706', '#dc2626'],
    art: 'fleet',
    image: null,
    images: [],
  },
];
