/**
 * SITE CONFIGURATION FILE
 * 
 * Update this file to change contact information, social links, and blog articles.
 * This is the ONLY file you need to edit for these updates.
 */

export const siteConfig = {
  // Basic Site Information
  name: 'Ashcroft Digital Solutions',
  description: 'AI-driven growth and automation agency helping growth-focused law firms scale through intelligent design, marketing systems, and automation.',
  url: 'https://ashcroftdigital.com', // Update with your actual domain
  
  // Contact Information
  contact: {
    email: 'admin@ashcroftdigital.com', // UPDATE THIS when ready
    phone: '+447459876677', // WhatsApp number (include country code)
    whatsappMessage: 'Hello! I\'d like to learn more about your services.',
  },
  
  // Social Media Links
  social: {
    linkedin: 'https://www.linkedin.com/company/ashcroft-digital/',
    facebook: 'https://www.facebook.com/share/19xU8GSxyv/',
    twitter: 'https://twitter.com/ashcroftdigital', // UPDATE THIS when ready
    instagram: 'https://instagram.com/ashcroftdigital', // UPDATE THIS when ready
    // Add more social platforms as needed
  },
  
  // SEO Meta Tags
  seo: {
    title: 'Ashcroft Digital Solutions | AI-Driven Growth & Automation for Law Firms',
    description: 'Transform your law firm with AI-driven design, marketing automation, and growth systems. Premium web solutions for growth-focused law firms.',
    keywords: 'law firm marketing, legal website design, AI automation for lawyers, law firm growth, legal practice automation, attorney marketing, law firm web design, AI automation for legal industry, client intake system, creative agency automation, lead generation systems, Webflow design agency, consulting automation, AI systems for business, process optimisation',
    author: 'Ashcroft Digital Solutions',
    ogImage: '/og-image.png', // Create and upload an Open Graph image (1200x630px recommended)
  },
};

// Blog Articles Data
// Add new articles to this array. They will automatically appear on the Insights page.
export const blogArticles = [
  {
    id: 1,
    slug: 'ai-driven-marketing-automation-future',
    title: 'The Future of AI-Driven Marketing Automation',
    excerpt: 'Discover how artificial intelligence is revolutionizing marketing workflows and customer engagement strategies.',
    category: 'AI & Automation',
    date: '2024-03-15',
    author: 'Ashcroft Team',
    readTime: '8 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000',
  },
  {
    id: 2,
    slug: 'high-converting-law-firm-websites',
    title: 'Building High-Converting Law Firm Websites',
    excerpt: 'Essential design principles and conversion strategies for growth-focused law firms looking to scale.',
    category: 'Web Design',
    date: '2024-03-10',
    author: 'Ashcroft Team',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000',
  },
  {
    id: 3,
    slug: 'scaling-business-smart-automation',
    title: 'Scaling Your Business with Smart Automation',
    excerpt: 'How to identify automation opportunities and implement systems that free up your time.',
    category: 'Business Growth',
    date: '2024-03-05',
    author: 'Ashcroft Team',
    readTime: '7 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000',
  },
  {
    id: 4,
    slug: 'roi-premium-web-design-law-firms',
    title: 'The ROI of Premium Web Design for Law Firms',
    excerpt: 'Why investing in professional web design pays dividends for growth-focused law firms.',
    category: 'Web Design',
    date: '2024-02-28',
    author: 'Ashcroft Team',
    readTime: '5 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000',
  },
  {
    id: 5,
    slug: 'client-journey-mapping-law-firms',
    title: 'Client Journey Mapping for Law Firms',
    excerpt: 'A comprehensive guide to understanding and optimizing your client experience in legal practice.',
    category: 'Strategy',
    date: '2024-02-20',
    author: 'Ashcroft Team',
    readTime: '10 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000',
  },
  {
    id: 6,
    slug: 'ai-tools-law-firms-should-use',
    title: 'AI Tools Every Law Firm Should Use',
    excerpt: 'Our curated list of the best AI tools for legal automation, client management, and productivity.',
    category: 'AI & Automation',
    date: '2024-02-15',
    author: 'Ashcroft Team',
    readTime: '9 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2000',
  },
  {
    id: 7,
    slug: 'building-scalable-business-systems',
    title: 'The Complete Guide to Building Scalable Business Systems',
    excerpt: 'Learn how to build scalable systems for your law firm with automation, AI, and thoughtful design.',
    category: 'Business Growth',
    date: '2024-02-10',
    author: 'Ashcroft Team',
    readTime: '12 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000',
  },
  {
    id: 8,
    slug: 'roi-marketing-automation',
    title: 'The ROI of Marketing Automation',
    excerpt: 'Discover how businesses save time, increase conversions, and scale growth by automating repetitive tasks.',
    category: 'Marketing',
    date: '2024-02-05',
    author: 'Ashcroft Team',
    readTime: '7 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000',
  },
  {
    id: 9,
    slug: 'building-high-converting-landing-pages',
    title: 'Building High-Converting Landing Pages',
    excerpt: 'Learn the key elements of high-converting landing pages that maximize engagement and drive conversions.',
    category: 'Web Design',
    date: '2024-01-28',
    author: 'Ashcroft Team',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2000',
  },
  {
    id: 10,
    slug: 'seo-2025-what-works',
    title: 'SEO in 2025: What Actually Works',
    excerpt: 'Explore the latest SEO strategies that actually work in 2025, from AI-driven content to technical SEO.',
    category: 'Marketing',
    date: '2024-01-20',
    author: 'Ashcroft Team',
    readTime: '10 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=2000',
  },
];

/**
 * HOW TO ADD A NEW BLOG ARTICLE:
 * 
 * 1. Copy the template below
 * 2. Update the id (use the next number in sequence)
 * 3. Fill in all the fields
 * 4. Add it to the blogArticles array above
 * 
 * Template:
 * {
 *   id: 7,
 *   title: 'Your Article Title Here',
 *   excerpt: 'A brief description of your article (1-2 sentences)',
 *   category: 'AI & Automation' | 'Web Design' | 'Business Growth' | 'Strategy',
 *   date: 'YYYY-MM-DD',
 *   author: 'Author Name',
 *   readTime: 'X min read',
 *   featured: true/false, // Featured articles appear first
 *   image: 'https://images.unsplash.com/photo-xxxxx', // Use Unsplash or your own image URL
 * }
 */
