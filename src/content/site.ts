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
  projects: [
    {
      id: "apparel-erp",
      slug: "apparel-erp",
      title: "Apparel ERP",
      summary:
        "An apparel ERP with store and inventory, accounts and commercial, and a visual planning board for order lines.",
      visibility: "public",
      period: { start: "2015-09", end: "2021-07" },
      context: "Software and IT for JCL Group.",
      role: "Assistant Manager (Software & IT), JCL Group",
      contribution: [
        "Built an apparel ERP, including store and inventory, accounts and commercial, and a visual planning board for order lines.",
      ],
      solution:
        "An apparel ERP covering store and inventory, accounts and commercial, and a visual planning board for order lines.",
      architecture:
        "The published record names Node.js, Express, JavaScript, ExtJS, Laravel, Bootstrap, CodeIgniter, HTML, and CSS for this role. It does not publish a separate architecture diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["apparel-erp"],
      technologyIds: [
        "node-js",
        "express",
        "javascript",
        "extjs",
        "laravel",
        "bootstrap",
        "codeigniter",
        "html",
        "css",
      ],
      principleIds: [],
      districtIds: ["systems"],
      assetIds: [],
    },
    {
      id: "doctor-registration",
      slug: "doctor-registration",
      title: "Doctor registration and certification",
      summary:
        "A doctor registration and certification system for the Bangladesh Medical and Dental Council.",
      visibility: "public",
      period: { start: "2012-07", end: "2013-12" },
      context: "Programming at Insert Technologies.",
      role: "Programmer, Insert Technologies",
      contribution: [
        "Built the Bangladesh Medical and Dental Council doctor registration and certification system with Zend.",
      ],
      solution:
        "The Bangladesh Medical and Dental Council doctor registration and certification system, built with Zend.",
      architecture:
        "The published record names Zend for this system. It does not publish a separate architecture diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["doctor-registration"],
      technologyIds: ["zend"],
      principleIds: [],
      districtIds: ["systems", "product"],
      assetIds: [],
    },
    {
      id: "wubbleyou-experiments",
      slug: "wubbleyou-experiments",
      title: "A/B tests for Wubbleyou",
      summary: "JavaScript A/B tests with Google Optimize, VWO, and Convert.",
      visibility: "public",
      period: { start: "2021-08" },
      context: "Software engineering at EchoLogyx.",
      role: "Software Engineer, EchoLogyx LTD",
      contribution: [
        "JavaScript A/B tests with Google Optimize, VWO, and Convert.",
        "Showed new employees how those A/B testing tools were used.",
      ],
      solution:
        "JavaScript A/B tests with Google Optimize, VWO, and Convert, and training for new employees on those tools.",
      architecture:
        "The published record names JavaScript tests in Google Optimize, VWO, and Convert. It does not publish a separate architecture diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["ab-testing"],
      technologyIds: ["javascript", "google-optimize", "vwo", "convert"],
      principleIds: [],
      districtIds: ["commerce"],
      assetIds: [],
    },
    {
      id: "splitbase-client-experiments",
      slug: "splitbase-client-experiments",
      title: "Experiments for SplitBase clients",
      summary:
        "Shopify storefront work and experiment implementation for SplitBase clients. Client stores and measured results are not published.",
      visibility: "public",
      period: { start: "2021-08" },
      context: "Software engineering at EchoLogyx for SplitBase clients.",
      role: "Software Engineer, EchoLogyx LTD",
      contribution: [
        "Built and changed Shopify themes, apps, product pages, carts, bundles, discounts, and integrations for SplitBase clients.",
        "Reviewed whether a requested price, shipping, content, or cart experiment was feasible on the store and the testing tool before building it.",
        "Implemented experiments with Intelligems, including variations that needed custom storefront code.",
        "Checked experiment tracking in Google Tag Manager and Google Analytics 4 after storefront changes.",
      ],
      solution:
        "Feasible experiments were implemented on the Shopify storefront. Requests the testing tool could not support were identified before build.",
      architecture:
        "The work uses Shopify themes and apps, Intelligems, Google Tag Manager, and Google Analytics 4. The EchoLogyx role also names Google Optimize, VWO, and Convert. Client store names and measured results are not published, and this record has no architecture diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["shopify-storefront"],
      technologyIds: [
        "shopify",
        "intelligems",
        "google-tag-manager",
        "google-analytics-4",
      ],
      principleIds: [],
      districtIds: ["commerce"],
      assetIds: [],
    },
    {
      id: "hr-access",
      slug: "hr-access",
      title: "HR and access control",
      summary:
        "An HR system from attendance through salary, and an access-control system with internal mail and a work dashboard.",
      visibility: "public",
      period: { start: "2015-09", end: "2021-07" },
      context: "Software and IT for JCL Group.",
      role: "Assistant Manager (Software & IT), JCL Group",
      contribution: [
        "Built an HR system from attendance through salary, and an access-control system with internal mail and a work dashboard.",
      ],
      solution:
        "An HR system from attendance through salary, plus access control, internal mail, and a work dashboard.",
      architecture:
        "The published record places this system in the same role as the apparel ERP. It does not assign a separate stack to the HR system, and it does not publish a diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["hr-access"],
      technologyIds: [],
      principleIds: [],
      districtIds: ["systems", "leadership"],
      assetIds: [],
    },
    {
      id: "compliance-exam",
      slug: "compliance-exam",
      title: "Compliance exam platform",
      summary:
        "The Green Grade UpSkill compliance exam system, with Ruby on Rails and an Android app.",
      visibility: "public",
      period: { start: "2014-04", end: "2015-08" },
      context: "Senior software development at SoltechBD.",
      role: "Senior Software Developer, SoltechBD",
      contribution: [
        "Built the Green Grade UpSkill compliance exam system with Ruby on Rails and an Android app.",
      ],
      solution:
        "The Green Grade UpSkill compliance exam system, built with Ruby on Rails and an Android app.",
      architecture:
        "The published record names Ruby on Rails and an Android app for this system. It does not publish a separate architecture diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["compliance-exam"],
      technologyIds: ["ruby-on-rails", "android"],
      principleIds: [],
      districtIds: ["product"],
      assetIds: [],
    },
    {
      id: "sazoo",
      slug: "sazoo",
      title: "Sazoo shoe store",
      summary:
        "An online shoe store with 3D product views, built with CodeIgniter and jQuery. The record does not say whether the store is still online.",
      visibility: "public",
      period: { start: "2014-01", end: "2014-03" },
      context: "Software development at Iris Technology Bangladesh.",
      role: "Software Developer, Iris Technology Bangladesh",
      contribution: [
        "Built the Sazoo online shoe store, with 3D product views, using CodeIgniter and jQuery.",
      ],
      solution:
        "The Sazoo online shoe store, with 3D product views, using CodeIgniter and jQuery.",
      architecture:
        "The published record names CodeIgniter, jQuery, and 3D product views. It does not say whether the store is still online, and it does not publish a diagram.",
      decisionIds: [],
      validation: [],
      outcomes: [],
      lessons: ["No measured outcome from this work is published."],
      capabilityIds: ["online-store"],
      technologyIds: ["codeigniter", "jquery"],
      principleIds: [],
      districtIds: ["product"],
      assetIds: [],
    },
  ],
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
        "Software engineering at EchoLogyx, including work for SplitBase clients.",
      contribution: [
        "Laravel development for Wubbleyou.",
        "JavaScript A/B tests with Google Optimize, VWO, and Convert.",
        "Showed new employees how those A/B testing tools were used.",
        "Built and changed Shopify themes, apps, product pages, carts, bundles, discounts, and integrations for SplitBase clients.",
        "Reviewed whether a requested price, shipping, content, or cart experiment was feasible on the store and the testing tool before building it.",
        "Implemented experiments with Intelligems, including variations that needed custom storefront code.",
        "Checked experiment tracking in Google Tag Manager and Google Analytics 4 after storefront changes.",
        "Reviewed requirements and technical limits before development, interviewed developers, and helped new team members understand the projects.",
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
  capabilities: [
    {
      id: "apparel-erp",
      name: "Apparel ERP",
      summary:
        "Store and inventory, accounts and commercial, and a visual planning board for order lines, named in the JCL Group record.",
    },
    {
      id: "hr-access",
      name: "HR and access control",
      summary:
        "An HR system from attendance through salary, and access control with internal mail and a work dashboard.",
    },
    {
      id: "shopify-storefront",
      name: "Shopify storefront work",
      summary:
        "Themes, apps, product pages, carts, bundles, discounts, and integrations named for SplitBase clients.",
    },
    {
      id: "ab-testing",
      name: "A/B testing",
      summary:
        "JavaScript A/B tests with Google Optimize, VWO, and Convert, named in the EchoLogyx record.",
    },
    {
      id: "doctor-registration",
      name: "Doctor registration and certification",
      summary:
        "The Bangladesh Medical and Dental Council system named in the Insert Technologies record.",
    },
    {
      id: "compliance-exam",
      name: "Compliance exam platform",
      summary: "The Green Grade UpSkill system named in the SoltechBD record.",
    },
    {
      id: "online-store",
      name: "Online shoe store",
      summary:
        "The Sazoo store with 3D product views, named in the Iris Technology record.",
    },
  ],
  technologies: [
    {
      id: "joomla",
      name: "Joomla",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "wordpress",
      name: "WordPress",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "php",
      name: "PHP",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "zend",
      name: "Zend",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "codeigniter",
      name: "CodeIgniter",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "jquery",
      name: "jQuery",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "ruby-on-rails",
      name: "Ruby on Rails",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "android",
      name: "Android",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "node-js",
      name: "Node.js",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "extjs",
      name: "ExtJS",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "symfony",
      name: "Symfony",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "yii",
      name: "Yii",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "proteus",
      name: "Proteus",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "c",
      name: "C",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "express",
      name: "Express",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "javascript",
      name: "JavaScript",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "laravel",
      name: "Laravel",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "html",
      name: "HTML",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "css",
      name: "CSS",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "shopify",
      name: "Shopify",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "intelligems",
      name: "Intelligems",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "google-tag-manager",
      name: "Google Tag Manager",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "google-analytics-4",
      name: "Google Analytics 4",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "google-optimize",
      name: "Google Optimize",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "vwo",
      name: "VWO",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
    {
      id: "convert",
      name: "Convert",
      summary:
        "Named in the published career record. Exposure, not a mastery claim.",
    },
  ],
  principles: [
    {
      id: "understand",
      name: "Understand",
      summary: "Clarify the problem, the constraints, and who is affected.",
    },
    {
      id: "explore",
      name: "Explore",
      summary: "Compare workable options before committing to one design.",
    },
    {
      id: "design",
      name: "Design",
      summary: "Choose a structure and record why the alternatives lost.",
    },
    {
      id: "build-and-validate",
      name: "Build and validate",
      summary:
        "Implement the design and check it against the original constraints.",
    },
    {
      id: "learn",
      name: "Learn",
      summary:
        "Keep what held up and change what the evidence did not support.",
    },
  ],
  districts: [
    {
      id: "core",
      name: "Engineering Core",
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
        "Shopify, e-commerce, and conversion work in the published record, plus the experimentation lab.",
    },
    {
      id: "automation",
      name: "Automation & Intelligence",
      summary:
        "Automation and integrations in the published record, plus the synthetic workflow lab.",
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
