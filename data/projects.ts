// Single source of truth for the "Selected Work" section and the /work/[slug] case-study pages.
// Anything in [square brackets] is placeholder copy from the prototypes — replace it with real details.

// TODO: replace placeholder links/values with the real ones.
export const LINKS = {
  github: "https://github.com/firstminster",
  portfolioRepo: "https://github.com/firstminster/portfoliov2", // TODO: portfolio / CDK repo URL
  nu3careSite: "#", // TODO: Nu3care live site
  appStore: "https://apps.apple.com/us/app/nu3care/id6761327054", // TODO: Nu3care App Store URL
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.nu3careplus.nu3care", // TODO: Nu3care Google Play URL
  k12Live: "https://dayspringacademy.co/",
  k12Portal: "https://portal.dayspringacademy.co/",
};
export const AWS_MONTHLY_COST = "[$X]"; // TODO: real monthly AWS cost

export type Category = "mobile" | "web" | "fullstack" | "cloud";
export type TagVariant = "amber" | "green" | "indigo" | "neutral";
export type Accent = "green" | "indigo" | "amber";
export type IconKey =
  | "phone"
  | "monitor"
  | "database"
  | "download"
  | "globe"
  | "layout";

export interface TagItem {
  label: string;
  variant: TagVariant;
}
export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
  variant?: "primary" | "outline" | "outlineGreen";
}
export interface Shot {
  src: string;
  caption?: string;
}
export interface FlowNode {
  label: string;
  sub?: string;
  neutral?: boolean;
}
export interface FlowRow {
  title?: string;
  nodes: FlowNode[];
}
export interface Stat {
  label: string;
  value: string;
}

export type CardMedia =
  | { type: "phones"; shots: Shot[] }
  | { type: "browser"; shot: Shot }
  | { type: "flow"; rows: FlowRow[]; note: string };

export interface Gallery {
  heading: string;
  intro?: string;
  kind: "phones" | "browser";
  shots: Shot[];
}

export interface Project {
  slug: string;
  shortTitle: string;
  accent: Accent;
  categories: Category[];
  featured?: boolean;
  seoDescription: string;
  card: {
    tags: TagItem[];
    title: string;
    summary: string;
    stats?: Stat[];
    stack: string[];
    links: LinkItem[];
    media: CardMedia;
  };
  caseStudy: {
    tags: TagItem[];
    title: string;
    lede: string;
    actions: LinkItem[];
    meta: Stat[];
    hero:
      | { type: "gallery"; shots: Shot[] }
      | { type: "flow"; heading: string; rows: FlowRow[]; footnotes: string[] };
    problem: { heading: string; body: string };
    built: {
      heading: string;
      items: { icon?: IconKey; title: string; body: string }[];
    };
    galleries: Gallery[];
    decisions?: { heading: string; items: string[] };
    outcomes?: { heading: string; items: Stat[] };
    stack: string[];
    footerLink?: LinkItem;
  };
}

const NU3_APP = "/assets/portfolio-canvas-images/nu3care-mobile-app";
const NU3_WEB = "/assets/portfolio-canvas-images/nu3care-website-dashboard";
const K12 = "/assets/portfolio-canvas-images/k12-school";

const awsFlowRows: FlowRow[] = [
  {
    title: "Serving the site",
    nodes: [
      { label: "Visitor", sub: "Browser", neutral: true },
      { label: "Route 53", sub: "firstminster.dev DNS" },
      { label: "CloudFront + ACM", sub: "CDN and HTTPS" },
      { label: "S3 / Amplify", sub: "Next.js static build" },
    ],
  },
  {
    title: "Contact form",
    nodes: [
      { label: "Form submit", sub: "fetch POST", neutral: true },
      { label: "API Gateway", sub: "HTTP API, rate-limited" },
      { label: "Lambda", sub: "Node.js, validates input" },
      { label: "SES", sub: "Email to my inbox" },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "nu3care",
    shortTitle: "Nu3care",
    accent: "green",
    categories: ["mobile", "web", "fullstack"],
    featured: true,
    seoDescription:
      "Case study: Nu3care, a nutrition platform on iOS, Android and web — React Native app, five role-based dashboards and a Node.js + MongoDB backend.",
    card: {
      tags: [
        { label: "Featured · Client", variant: "amber" },
        { label: "Mobile + Web", variant: "green" },
        { label: "Full-stack", variant: "indigo" },
      ],
      title: "Nu3care: a nutrition platform on iOS, Android and web",
      summary:
        "I built the whole product: the React Native app on both app stores, web dashboards for five user roles (super-admins, admins, dieticians, kitchens and pharmacies), and the Node.js and MongoDB backend that powers them.",
      stats: [
        { label: "Platforms", value: "iOS · Android · Web" },
        { label: "User roles", value: "5 dashboards" },
        { label: "Status", value: "Live on both stores" },
      ],
      stack: [
        "React Native",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
      ],
      links: [
        { label: "Read case study", href: "/work/nu3care", variant: "primary" },
        { label: "App Store", href: LINKS.appStore, external: true },
        { label: "Google Play", href: LINKS.googlePlay, external: true },
      ],
      media: {
        type: "phones",
        shots: [
          { src: `${NU3_APP}/app-onboarding.png`, caption: "Onboarding" },
          { src: `${NU3_APP}/app-home.png`, caption: "Home and services" },
          { src: `${NU3_APP}/app-scan.png`, caption: "Meal scanning" },
        ],
      },
    },
    caseStudy: {
      tags: [
        { label: "Client project", variant: "amber" },
        { label: "Mobile + Web", variant: "green" },
        { label: "Full-stack", variant: "indigo" },
      ],
      title: "Nu3care: nutrition and wellness on iOS, Android and web",
      lede: "I built the product end to end: the mobile app, the role-based web dashboards, and the Node.js and MongoDB backend behind both. Then I took the app through review and release on the App Store and Google Play.",
      actions: [
        {
          label: "View live site",
          href: LINKS.nu3careSite,
          external: true,
          variant: "primary",
        },
        { label: "App Store", href: LINKS.appStore, external: true },
        { label: "Google Play", href: LINKS.googlePlay, external: true },
      ],
      meta: [
        { label: "My role", value: "Full-stack engineer" },
        // { label: "Timeline", value: "[Month year] – [Month year]" },
        // { label: "Team", value: "[e.g. me + 1 backend dev + designer]" },
        { label: "Platforms", value: "iOS · Android · Web" },
      ],
      hero: {
        type: "gallery",
        shots: [
          { src: `${NU3_WEB}/nu3-landing-hero.png`, caption: "Landing page" },
          {
            src: `${NU3_WEB}/nu3-dash-overview.png`,
            caption: "Super-admin dashboard: platform overview",
          },
        ],
      },
      problem: {
        heading: "The problem",
        body: "Generic diet apps ignore African foods and prices; professional nutrition advice is scarce and costly; healthy meals and supplements are hard to find",
      },
      built: {
        heading: "What I built",
        items: [
          {
            icon: "phone",
            title: "Mobile app",
            body: "React Native app for clients: onboarding, nutritionist search, photo-based meal scanning for calories and macros, weekly meal plans, subscriptions and chat with their dietician.",
          },
          {
            icon: "monitor",
            title: "Role-based dashboards",
            body: "Separate views and permissions for super-admins, admins, dieticians, kitchens and pharmacies.",
          },
          {
            icon: "database",
            title: "Backend API",
            body: "Node.js and MongoDB API serving the app and all five dashboards: auth, orders, meal plans, whatever it handles.",
          },
          {
            icon: "download",
            title: "Store release",
            body: "Builds, signing, review and publishing on the App Store and Google Play.",
          },
        ],
      },
      galleries: [
        {
          heading: "The mobile app",
          intro: "The client-facing app, live on iOS and Android.",
          kind: "phones",
          shots: [
            { src: `${NU3_APP}/app-onboarding.png`, caption: "Onboarding" },
            { src: `${NU3_APP}/app-home.png`, caption: "Home and services" },
            { src: `${NU3_APP}/app-scan.png`, caption: "AI Meal scanning" },
            { src: `${NU3_APP}/app-mealplan.png`, caption: "Weekly meal plan" },
            {
              src: `${NU3_APP}/app-meal-detail.png`,
              caption: "Meal nutrition detail",
            },
          ],
        },
        {
          heading: "Dashboard and website",
          intro:
            "Dashboard screens are from the staging environment. Names, emails and figures are blurred.",
          kind: "browser",
          shots: [
            {
              src: `${NU3_WEB}/nu3-dash-mealplans.png`,
              caption:
                "Meal plan management: weekly calendar per patient with daily nutrition totals",
            },
            {
              src: `${NU3_WEB}/nu3-dash-patients.png`,
              caption:
                "Patient management with status, pagination and quick create",
            },
            {
              src: `${NU3_WEB}/nu3-dash-subscriptions.png`,
              caption:
                "Billing: subscription plans, status and payments across all patients",
            },
            {
              src: `${NU3_WEB}/nu3-landing-app.png`,
              caption: "Landing page: app download and community sign-up",
            },
          ],
        },
      ],
      // decisions: {
      //   heading: "Key decisions",
      //   items: [
      //     "[e.g. Chose React Native so one codebase covered iOS and Android]",
      //     "[e.g. How you structured role permissions so each dashboard only shows what that role needs]",
      //     "[A hard problem you solved, e.g. an App Store rejection and how you fixed it]",
      //   ],
      // },
      // outcomes: {
      //   heading: "Outcome",
      //   items: [
      //     { value: "2 stores", label: "Live on the App Store and Google Play" },
      //     { value: "5 roles", label: "Served from one platform" },
      //     {
      //       value: "[X]",
      //       label: "[Downloads, users or orders, if you can share it]",
      //     },
      //   ],
      // },
      stack: [
        "React Native",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
    },
  },
  {
    slug: "k12-school-platform",
    shortTitle: "K-12 School Platform",
    accent: "indigo",
    categories: ["web", "fullstack"],
    seoDescription:
      "Case study: a K-12 school platform — public website with online admissions, a student portal, and a Node.js + PostgreSQL API.",
    card: {
      tags: [
        { label: "Client", variant: "amber" },
        { label: "Full-stack", variant: "indigo" },
      ],
      title: "K-12 School Platform",
      summary:
        "Public website for admissions and payments, a student portal for records, academics and fees, and the Node.js and PostgreSQL API behind it.",
      stack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL"],
      links: [
        {
          label: "Read case study",
          href: "/work/k12-school-platform",
          variant: "outlineGreen",
        },
        { label: "Live demo", href: LINKS.k12Live, external: true },
      ],
      media: { type: "browser", shot: { src: `${K12}/school-home.png` } },
    },
    caseStudy: {
      tags: [
        { label: "Client project", variant: "amber" },
        { label: "Full-stack", variant: "indigo" },
        { label: "Portal in progress", variant: "neutral" },
      ],
      title:
        "K-12 School Platform: one system for admissions, records and fees",
      lede: "For a private K-12 school, I built the public website, I'm building the student portal, and I'm building the Node.js and PostgreSQL API that connects them.",
      actions: [
        {
          label: "View live site",
          href: LINKS.k12Live,
          external: true,
          variant: "primary",
        },
        { label: "Student portal", href: LINKS.k12Portal, external: true },
      ],
      meta: [
        { label: "My role", value: "Full-stack engineer" },
        // { label: "Timeline", value: "[Month year] – present" },
        // {
        //   label: "Team",
        //   value: "[e.g. solo, with school admin as stakeholder]",
        // },
        // { label: "Users", value: "Parents · staff · admins" },
      ],
      hero: {
        type: "gallery",
        shots: [
          {
            src: `${K12}/school-home.png`,
            caption: "Public website: homepage",
          },
          {
            src: `${K12}/school-onboard-form.png`,
            caption:
              "Existing-student onboarding: moving current students onto the portal",
          },
        ],
      },
      problem: {
        heading: "The problem",
        body: "Admissions, fee payments and student records were handled on paper and spreadsheets, so parents had no easy way to apply or pay online and staff spent hours reconciling records.",
      },
      built: {
        heading: "What I built",
        items: [
          {
            icon: "globe",
            title: "Public website",
            body: "Admissions, payments, news, events and galleries, plus guided onboarding for existing students with a chaptered video walkthrough and optional voice help. Live.",
          },
          {
            icon: "layout",
            title: "Student portal",
            body: "Student management, academics, fees and finance, staff records and parent communication. In progress.",
          },
          {
            icon: "database",
            title: "Backend API",
            body: "Node.js and Express with PostgreSQL: auth and roles, student records, fees, results. In progress.",
          },
        ],
      },
      galleries: [
        {
          heading: "Screens",
          intro:
            "Built for parents of every comfort level with technology: each step is explained, and help is one tap away.",
          kind: "browser",
          shots: [
            {
              src: `${K12}/school-onboard-video.png`,
              caption: "Chaptered video walkthrough before onboarding starts",
            },
            {
              src: `${K12}/school-onboard-guide.png`,
              caption: "Optional voice guidance that explains each field",
            },
            {
              src: `${K12}/school-portal-signin.png`,
              caption:
                "Student portal sign-in, admissions and application status",
            },
            {
              src: `${K12}/school-values.png`,
              caption: "Website content sections: values and school stats",
            },
          ],
        },
      ],
      // decisions: {
      //   heading: "Key decisions",
      //   items: [
      //     "[e.g. Chose PostgreSQL because students, classes, fees and results are closely related records]",
      //     "[e.g. How you designed roles so parents, teachers and admins each see only their own data]",
      //     "[e.g. Shipping the website first so admissions went online while the portal was still being built]",
      //   ],
      // },
      // outcomes: {
      //   heading: "Outcome so far",
      //   items: [
      //     { value: "Live", label: "Public website with online admissions" },
      //     { value: "[X]", label: "[Online applications or payments received]" },
      //     {
      //       value: "[Next]",
      //       label: "[Portal launch target or next milestone]",
      //     },
      //   ],
      // },
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux",
        "Node.js",
        "Express",
        "PostgreSQL",
      ],
      // footerLink: { label: "Live demo", href: LINKS.k12Live, external: true },
    },
  },
  {
    slug: "portfolio-on-aws",
    shortTitle: "This portfolio, on AWS",
    accent: "amber",
    categories: ["cloud"],
    seoDescription:
      "Case study: moving this portfolio from Vercel to AWS — CloudFront hosting, a serverless contact form, infrastructure as code and cost guardrails.",
    card: {
      tags: [
        { label: "Cloud", variant: "amber" },
        { label: "Personal", variant: "indigo" },
      ],
      title: "This portfolio, on AWS",
      summary: `Moved from Vercel to AWS: CDN hosting, a serverless contact form, and a budget alert so it stays at about ${AWS_MONTHLY_COST} a month.`,
      stack: ["Next.js", "AWS Lambda", "CloudFront", "AWS CDK"],
      links: [
        {
          label: "How it's built",
          href: "/work/portfolio-on-aws",
          variant: "outlineGreen",
        },
        { label: "GitHub", href: LINKS.portfolioRepo, external: true },
      ],
      media: {
        type: "flow",
        rows: [
          {
            nodes: [
              { label: "Route 53" },
              { label: "CloudFront" },
              { label: "Amplify / S3" },
            ],
          },
          {
            nodes: [
              { label: "Contact form" },
              { label: "API Gateway" },
              { label: "Lambda" },
              { label: "SES" },
            ],
          },
        ],
        note: "+ AWS Budgets alert · infrastructure in CDK (TypeScript)",
      },
    },
    caseStudy: {
      tags: [
        { label: "Cloud", variant: "amber" },
        { label: "Personal project", variant: "indigo" },
      ],
      title: "This portfolio, on AWS: hosting, serverless and cost control",
      lede: "I moved this site from Vercel to AWS to get hands-on with the services clients actually use: a CDN, serverless functions, infrastructure as code and billing guardrails.",
      actions: [],
      meta: [
        { label: "Role", value: "Solo: build and infrastructure" },
        // { label: "Timeline", value: "[Month year]" },
        // { label: "Monthly cost", value: `≈ ${AWS_MONTHLY_COST}` },
        { label: "Certification", value: "AWS Cloud Practitioner" },
      ],
      hero: {
        type: "flow",
        heading: "Architecture",
        rows: awsFlowRows,
        footnotes: [
          "Everything defined in AWS CDK (TypeScript)",
          "Deploys via GitHub Actions",
          "AWS Budgets alert",
        ],
      },
      problem: {
        heading: "Why I did it",
        body: "I had deployed production apps on DigitalOcean and Vercel and earned the AWS Cloud Practitioner certification, but I lacked hands-on experience with AWS itself. Rebuilding my own site's infrastructure was a low-risk way to learn the core services end to end, costs included.",
      },
      built: {
        heading: "What I set up",
        items: [
          {
            title: "Hosting and CDN",
            body: "Static Next.js build served from [S3 behind CloudFront / Amplify Hosting], with HTTPS from ACM and DNS in Route 53.",
          },
          {
            title: "Serverless contact form",
            body: "API Gateway calls a Node.js Lambda that validates the message and sends it with SES. No server to keep running.",
          },
          {
            title: "Infrastructure as code",
            body: "The whole stack is defined in AWS CDK with TypeScript, so it can be rebuilt or torn down with one command.",
          },
          {
            title: "Cost guardrails",
            body: `An AWS Budgets alert at ${AWS_MONTHLY_COST} a month, and least-privilege IAM roles for the Lambda and deploy pipeline.`,
          },
        ],
      },
      galleries: [],
      // decisions: {
      //   heading: "What I learned",
      //   items: [
      //     "[A real snag, e.g. getting SES out of sandbox mode, or CloudFront cache invalidation on deploy]",
      //     "[How it compares with DigitalOcean and Vercel for a client project]",
      //     "[What you'd do next, e.g. moving a Node.js API like the school platform's onto Lambda or ECS]",
      //   ],
      // },
      // outcomes: {
      //   heading: "Results",
      //   items: [
      //     { value: `${AWS_MONTHLY_COST}/mo`, label: "Running cost" },
      //     { value: "[XX]", label: "Lighthouse performance score" },
      //     { value: "[X] min", label: "From git push to live" },
      //   ],
      // },
      stack: [
        "Next.js",
        "AWS CDK",
        "TypeScript",
        "CloudFront",
        "Route 53",
        "API Gateway",
        "AWS Lambda",
        "SES",
      ],
      footerLink: {
        label: "CDK code on GitHub",
        href: LINKS.portfolioRepo,
        external: true,
      },
    },
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNeighbours = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
};
