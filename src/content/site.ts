import type { SiteContent } from "@/schemas/content";

/**
 * Public content. Name, role, email, and the career record were approved on
 * 8 December 2026 from the 4 November 2022 resume. Phone, home address, date
 * of birth, marital status, and outcome counts stay off this module.
 */
export const site: SiteContent = {
  profile: {
    id: "owner",
    name: "M.A.K. Ripon",
    role: "Software Engineer",
    promise: "I engineer complex ideas into practical digital systems.",
    promiseStatus: "working-copy",
    contact: "njrips@gmail.com",
  },
  projects: [],
  evidence: [],
  experience: [
    {
      id: "echologyx",
      title: "Software Engineer",
      organization: "EchoLogyx LTD",
      visibility: "public",
      start: "2021-08",
      end: null,
      summary:
        "Software engineering at EchoLogyx. The November 2022 resume leaves the end date unset.",
      contribution: [
        "Laravel development for Wubbleyou.",
        "JavaScript A/B tests with Google Optimize, VWO, and Convert.",
        "Showed new employees how those A/B testing tools were used.",
      ],
    },
    {
      id: "jcl-group",
      title: "Assistant Manager (Software & IT)",
      organization: "JCL Group",
      visibility: "public",
      start: "2015-09",
      end: "2021-07",
      summary: "Software and IT for JCL Group.",
      contribution: [
        "Built an apparel ERP, including store and inventory, accounts and commercial, and a visual planning board for order lines.",
        "Built an HR system from attendance through salary, and an access-control system with internal mail and a work dashboard.",
        "Built the Moinuddin Memorial College accounts and management system.",
        "Set up the group mail server and an Android app of summary data and graphs for management.",
        "Built and maintained websites for the group.",
        "Looked after IT equipment and HR rules for the sister companies.",
        "The role used Node.js, Express, JavaScript, ExtJS, Laravel, Bootstrap, CodeIgniter, HTML, and CSS.",
      ],
    },
    {
      id: "soltechbd",
      title: "Senior Software Developer",
      organization: "SoltechBD",
      visibility: "public",
      start: "2014-04",
      end: "2015-08",
      summary: "Senior software development at SoltechBD.",
      contribution: [
        "Built the Green Grade UpSkill compliance exam system with Ruby on Rails and an Android app.",
        "Built a Bitcoin pay-per-click site with Symfony.",
        "Built a Creative Tiles floor-planning site with Yii, and a stock and inventory system with Node.js and ExtJS.",
        "Built a dyeing and washing management system with Node.js and ExtJS.",
        "Designed a fire-controller board in Proteus and programmed it in C.",
      ],
    },
    {
      id: "iris-technology",
      title: "Software Developer",
      organization: "Iris Technology Bangladesh",
      visibility: "public",
      start: "2014-01",
      end: "2014-03",
      summary: "Software development at Iris Technology Bangladesh.",
      contribution: [
        "Built the Sazoo online shoe store, with 3D product views, using CodeIgniter and jQuery.",
        "Built iristechbd.com with CodeIgniter.",
      ],
    },
    {
      id: "insert-technologies",
      title: "Programmer",
      organization: "Insert Technologies",
      visibility: "public",
      start: "2012-07",
      end: "2013-12",
      summary: "Programming at Insert Technologies.",
      contribution: [
        "Built the Bangladesh Medical and Dental Council doctor registration and certification system with Zend.",
        "Built an order and billing system for Melange restaurant, and a billing and inventory system for a general store.",
        "Designed bdhangouts.com and inserttech.com in PHP.",
      ],
    },
    {
      id: "intelligent-image-management",
      title: "Project Supervisor",
      organization: "Intelligent Image Management Ltd.",
      visibility: "public",
      start: "2012-02",
      end: "2012-06",
      summary: "Project supervision at Intelligent Image Management Ltd.",
      contribution: [
        "Checked quality for a Google Street View privacy-blurring project.",
        "Supervised an advocacy-book OCR conversion.",
      ],
    },
    {
      id: "egen-solutions",
      title: "SEO Specialist",
      organization: "Egen Solutions",
      visibility: "public",
      start: "2008-03",
      end: "2010-08",
      summary: "SEO work at Egen Solutions.",
      contribution: [
        "Affiliate marketing, blogging, SEO, and forex monitoring.",
        "Customized an MLM site in Joomla and websites in WordPress.",
      ],
    },
  ],
  decisions: [],
  capabilities: [],
  technologies: [],
  principles: [],
  districts: [
    {
      id: "core",
      name: "Nexus Core",
      summary:
        "Identity, philosophy, career evolution, and the capability network.",
    },
    {
      id: "systems",
      name: "Systems Architecture",
      summary:
        "Backend, APIs, data, infrastructure, reliability, and the architecture lab.",
    },
    {
      id: "product",
      name: "Product Engineering",
      summary:
        "Frontend, applications, UX, product delivery, and the product lifecycle.",
    },
    {
      id: "commerce",
      name: "Commerce & Experimentation",
      summary:
        "Shopify, e-commerce, conversion work, analytics, and the experimentation lab.",
    },
    {
      id: "automation",
      name: "Automation & Intelligence",
      summary:
        "Python, automation, integrations, AI-assisted systems, and the workflow lab.",
    },
    {
      id: "leadership",
      name: "Engineering Leadership",
      summary:
        "System design, mentoring, collaboration, technical decisions, and the decision archive.",
    },
  ],
};

export const approach = [
  {
    title: "Understand",
    summary: "Clarify the problem, the constraints, and who is affected.",
  },
  {
    title: "Explore",
    summary: "Compare workable options before committing to one design.",
  },
  {
    title: "Design",
    summary: "Choose a structure and record why the alternatives lost.",
  },
  {
    title: "Build and validate",
    summary:
      "Implement the design and check it against the original constraints.",
  },
  {
    title: "Learn",
    summary: "Keep what held up and change what the evidence did not support.",
  },
] as const;
