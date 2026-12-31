export const services = [
  {
    title: 'Shopify Troubleshooting',
    href: '/services/shopify-troubleshooting/',
    description:
      'Finding out why a cart, theme, or app stopped working, then fixing it or explaining exactly what needs to change.',
    icon: 'shopping-cart',
  },
  {
    title: 'Theme & App Customization',
    description:
      'Small, scoped Liquid, JavaScript, and CSS changes that help third-party apps fit an existing theme without a rebuild.',
    icon: 'wrench',
  },
  {
    title: 'Technical Support & Documentation',
    description:
      'Clear replies for merchants, bug reports developers can reproduce, and help articles that answer repeat questions.',
    icon: 'document',
  },
  {
    title: 'Small Business Websites',
    description:
      'Simple, fast websites for local businesses, from planning and content structure through to launch.',
    icon: 'laptop',
  },
];

export const shopifyProblems = [
  {
    title: 'Cart Froze When Removing a Free Gift',
    id: 'cart-free-gift',
    problem:
      'A Shopify storefront became unresponsive when customers removed an automatically added free gift from the cart.',
    investigation:
      'I traced the cart update lifecycle and isolated the issue to custom DOM monitoring interacting with another quick-cart implementation. A MutationObserver was repeatedly reacting to cart changes and creating an unintended update loop.',
    solution:
      'I removed the overly broad observer logic and narrowed the integration so the gift functionality responded only to the cart events it actually needed.',
    result:
      'Gift removal worked normally again without freezing the storefront or disrupting the existing cart experience.',
    tags: ['JavaScript', 'Shopify', 'MutationObserver', 'Cart Debugging'],
  },
  {
    title: 'Hiding Sold-Out Variants Before Native Support Existed',
    id: 'sold-out-variants',
    problem:
      'The inventory-management app could hide an entire product when all variants were sold out, but it did not yet support hiding individual unavailable variants on the product page.',
    investigation:
      'I reviewed how the theme represented unavailable variants and found that sold-out options could be identified through their disabled state in the rendered product controls.',
    solution:
      'I created a lightweight JavaScript enhancement that monitored the variant selector, detected disabled sold-out options, and automatically hid them as the product interface changed.',
    result:
      'Customers only saw purchasable variants while the merchant continued using the existing app and theme without waiting for native variant-level support.',
    tags: ['JavaScript', 'Shopify', 'MutationObserver', 'Variant Logic'],
  },
  {
    title: 'Adding a View Product Action Inside an Upsell Detail View',
    id: 'upsell-product-link',
    problem:
      'A merchant wanted customers to inspect an upsell product in its original storefront context before deciding whether to add it. The upsell detail view was rendered inside an iframe without the merchant\'s normal product-page layout or navigation.',
    investigation:
      'I reviewed how the upsell detail view was rendered and identified where the product information and existing action controls were inserted inside the iframe-based flow.',
    solution:
      'I added a lightweight custom element beneath the existing upsell controls that linked directly to the product page and opened it in a new tab without interrupting the upsell flow.',
    result:
      'Customers could review the original product page before making a decision while the existing upsell interaction and app behavior remained unchanged.',
    tags: ['JavaScript', 'Shopify', 'Iframe', 'Upsell UX'],
  },
];

export const projects = [
  {
    title: 'Sari Electronics',
    description:
      'A website for my family\'s telecommunications repair and installation business in Medan. I led the planning, scope, review, and launch, with AI-assisted development.',
    tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'Playwright'],
    demoUrl: 'https://sarielectronics.com/',
    demoLabel: 'Visit Website',
    repoUrl: '',
  },
  {
    title: 'Blogsy',
    description:
      'A Blog RSS engine built with Next.js that fetches and displays RSS feeds in a clean, readable interface.',
    tags: ['Next.js', 'RSS', 'API', 'Vercel'],
    demoUrl: 'https://blogsy.vercel.app',
    repoUrl: 'https://github.com/Febby/Blogsy',
  },
  {
    title: 'Wizionary',
    description:
      'An interactive audio player built with React and powered by Vite, featuring playback controls and a responsive layout.',
    tags: ['React', 'Vite', 'Web Audio', 'Vercel'],
    demoUrl: 'https://wizionary-audio-player.vercel.app',
    repoUrl: '',
  },
];

export const blogPosts = [
  {
    title: 'How to Debug Shopify Cart Drawer Issues',
    excerpt:
      'A practical walkthrough of the most common cart drawer problems in Shopify themes — from JavaScript conflicts to app embed timing issues — and how to fix them.',
    category: 'Shopify',
    label: 'New guide',
    slug: 'debug-shopify-cart-drawer-issues',
  },
  {
    title: 'Useful JavaScript Snippets for Shopify Stores',
    excerpt:
      'A collection of reusable JavaScript snippets for common Shopify customizations: cart attribute updates, variant switching, sticky headers, and more.',
    category: 'JavaScript',
    label: 'New guide',
    slug: 'javascript-snippets-shopify-stores',
  },
  {
    title: 'Lessons From Supporting Shopify Merchants',
    excerpt:
      'What I have learned from troubleshooting hundreds of Shopify support tickets — patterns, common mistakes, and how to communicate technical fixes clearly.',
    category: 'Shopify',
    label: 'Field note',
    slug: 'lessons-supporting-shopify-merchants',
  },
  {
    title: 'Building a Fast Portfolio With Modern Front-End Tools',
    excerpt:
      'How I rebuilt my portfolio using Astro and Tailwind CSS — the decisions I made, the tradeoffs, and what makes this stack great for developer portfolios.',
    category: 'Front-End',
    label: 'Field note',
    slug: 'fast-portfolio-modern-frontend-tools',
  },
];

export const resources = [
  {
    title: 'Shopify Debugging Checklist',
    description:
      'A step-by-step checklist for diagnosing common Shopify front-end issues: cart, apps, theme conflicts, and JavaScript errors.',
    status: 'coming-soon',
  },
  {
    title: 'JavaScript Snippet Library for Shopify',
    description:
      'A curated set of copy-paste JavaScript snippets for Shopify store customizations, tested and documented.',
    status: 'coming-soon',
  },
  {
    title: 'Portfolio Starter Template',
    description:
      'A clean Astro + Tailwind portfolio template for developers. Designed to be fast, accessible, and easy to customize.',
    status: 'coming-soon',
  },
  {
    title: 'Front-End Troubleshooting Guide',
    description:
      'A practical reference guide for debugging front-end issues in eCommerce stores and web applications.',
    status: 'coming-soon',
  },
  {
    title: 'Recommended Tools & Resources',
    description:
      'The tools, extensions, and resources I use daily for front-end development, Shopify work, and productivity.',
    status: 'coming-soon',
  },
];

export const skillGroups = [
  {
    title: 'Front-End',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Astro'],
  },
  {
    title: 'Styling',
    skills: ['Tailwind CSS', 'SCSS', 'Responsive Design', 'CSS Grid', 'Flexbox'],
  },
  {
    title: 'Shopify',
    skills: [
      'Shopify Themes',
      'Liquid',
      'AJAX Cart',
      'App Embeds',
      'Third-Party App Integrations',
      'Storefront Debugging',
    ],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Vercel', 'WordPress', 'VS Code', 'Figma', 'Browser DevTools'],
  },
  {
    title: 'Support & Communication',
    skills: [
      'Merchant Support',
      'Technical Documentation',
      'Troubleshooting',
      'Client Communication',
    ],
  },
];
