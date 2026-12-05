// Facts on this page come only from semolina.io (home, pricing, marketplace, blog).
// New wording, same facts. Add-ons are the only new offers; their prices are placeholders.

export const site = {
  url: "https://www.semolina.io",
  name: "Semolina",
  title: "Semolina — AI Customer Support Agent for Chat & Voice | Free Plan",
  description:
    "Semolina is an AI support agent for website chat and phone calls. Trained on your docs, it checks orders and invoices and hands off to your team. Free plan.",
  // Bump when page copy changes; used for sitemap lastmod.
  updated: "2026-12-05",
};

export const links = {
  signIn: "https://www.semolina.io/sign-in",
  getStarted: "https://www.semolina.io/sign-in",
  bookCall: "https://cal.com/saksham-sharma-dzpttt/30min",
  marketplace: "https://www.semolina.io/marketplace",
  blog: "https://www.semolina.io/blogs",
  privacy: "https://www.semolina.io/privacy-policy",
  terms: "https://www.semolina.io/terms-and-conditions",
  refund: "https://www.semolina.io/refund-policy",
};

export const nav = [
  { label: "Who it's for", href: "/#who-its-for" },
  { label: "Features", href: "/#features" },
  { label: "Integrations", href: "/#integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Meet Mo", href: "/mo" },
];

export const integrations = ["Shopify", "Stripe", "Slack", "Vapi", "HTML", "React", "Next.js", "JavaScript"];

/* ---------- Who it's for ---------- */
export type Audience = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  tools: string[];
  more?: { label: string; href: string };
};

export const audiences: Audience[] = [
  {
    id: "stores",
    label: "Online stores",
    title: "Shopify AI support for your online store",
    body: "Ecommerce shoppers ask the same things every day. Semolina answers them from your live Shopify data instead of a canned reply.",
    points: [
      "Tells customers where their order is",
      "Shares delivery updates as they happen",
      "Answers refund questions from your own policy",
    ],
    tools: ["Shopify", "Slack"],
    more: { label: "AI support for Shopify stores", href: "/shopify" },
  },
  {
    id: "saas",
    label: "SaaS & software",
    title: "AI customer support for software teams",
    body: "Billing questions clog your help desk. Semolina checks them against Stripe and passes anything unclear to a person.",
    points: [
      "Looks up invoices and payment status",
      "Sends customers their invoice links",
      "Escalates anything ambiguous to your team",
    ],
    tools: ["Stripe", "Slack"],
    more: { label: "AI support for SaaS teams", href: "/for/saas" },
  },
  {
    id: "services",
    label: "Service businesses",
    title: "An AI receptionist for service businesses",
    body: "Clinics, salons, studios, repair shops: when you're busy with a customer, the phone still rings. Semolina answers it like an AI receptionist, and handles your website chat too.",
    points: [
      "Answers inbound calls with an AI voice agent",
      "Hands bookings off to your appointment link",
      "Runs outbound call campaigns for reminders and follow-ups",
    ],
    tools: ["Vapi"],
    more: { label: "AI receptionist for service businesses", href: "/for/service-businesses" },
  },
  {
    id: "teams",
    label: "Larger teams",
    title: "Enterprise AI support, shaped around your organization",
    body: "More sites, more people, more review. Enterprise plans are scoped with you on a call.",
    points: [
      "White labeling and higher usage limits",
      "A customized dashboard and advanced integrations",
      "Security review and dedicated onboarding",
    ],
    tools: ["White label", "Custom dashboard"],
    more: { label: "Book an Enterprise call", href: links.bookCall },
  },
];

/* ---------- Why it's different ---------- */
export const reasons = [
  {
    eyebrow: "Accurate",
    title: "It answers from your facts only",
    body: "Every answer comes from the files and web pages you gave it, not the open internet. Update a source and the agent is current the same minute.",
  },
  {
    eyebrow: "Useful",
    title: "It gets things done",
    body: "It doesn't just reply. It looks up the order, checks the invoice, or shares the booking link, so the customer leaves with an answer.",
  },
  {
    eyebrow: "Honest",
    title: "It knows when to step aside",
    body: "When a person should take over, your team gets a Slack alert and can jump into the conversation mid-thread.",
  },
];

/* ---------- Setup ---------- */
export const steps = [
  {
    step: "Step 1 · Teach it",
    title: "Add what you already have",
    items: ["Upload PDFs, docs, Markdown or text files", "Or paste your website link and let it crawl", "Turn on auto-retrain so it never goes stale"],
  },
  {
    step: "Step 2 · Make it yours",
    title: "Set the look and the welcome",
    items: ["Write a greeting and three suggested questions", "Pick colour, launcher icon and position", "Connect Shopify, Stripe, Slack or Vapi"],
  },
  {
    step: "Step 3 · Go live",
    title: "Paste one line of code",
    items: ["Copy the ready-made snippet from your dashboard", "No package to install, no build step", "Reply to your first real customer from the inbox"],
  },
];

export const snippets: Record<string, string> = {
  HTML: `<script
  src="https://semolina-v2-widget.vercel.app/widget.js"
  data-organization-id="org_2f8Kd..."
></script>`,
  React: `useEffect(() => {
  const s = document.createElement("script");
  s.src = "https://semolina-v2-widget.vercel.app/widget.js";
  s.dataset.organizationId = "org_2f8Kd...";
  document.body.appendChild(s);
}, []);`,
  "Next.js": `<Script
  src="https://semolina-v2-widget.vercel.app/widget.js"
  data-organization-id="org_2f8Kd..."
  strategy="afterInteractive"
/>`,
  JavaScript: `const s = document.createElement("script");
s.src = "https://semolina-v2-widget.vercel.app/widget.js";
s.setAttribute("data-organization-id", "org_2f8Kd...");
document.body.appendChild(s);`,
};

/* ---------- Features ---------- */
export const features = [
  {
    eyebrow: "AI knowledge base",
    title: "Learns your business from your own documents",
    body: "PDFs, docs, Markdown, text files and full website crawls. Edit a source and the agent retrains itself.",
    kind: "kb" as const,
  },
  {
    eyebrow: "Website chat widget",
    title: "An AI chatbot for your website, in your brand",
    body: "Change the greeting, suggested questions, colour, icon and position in a simple form with a live preview. No new release needed.",
    kind: "widget" as const,
  },
  {
    eyebrow: "Shared inbox",
    title: "Every chat and call in one inbox",
    body: "Filter by unresolved, escalated or resolved. Step into any conversation as live chat, finish it, and mark it done.",
    kind: "inbox" as const,
  },
  {
    eyebrow: "AI actions",
    title: "Real answers from your real tools",
    body: "Order lookups in Shopify, invoices in Stripe, alerts in Slack and phone calls through Vapi.",
    kind: "actions" as const,
  },
];

export const extras = [
  { title: "AI voice agent", body: "Inbound and outbound calls through Vapi, using the same knowledge and the same inbox as chat." },
  { title: "Outbound call campaigns", body: "Schedule calls for reminders or follow-ups and track scheduled versus completed." },
  { title: "Analytics, already set up", body: "Conversations, resolved rate, call success rate and campaign spend. Nothing to install." },
];

/* ---------- Analytics (sample) ---------- */
export const sampleStats = [
  { label: "Conversations", value: "1,284", delta: "+12%" },
  { label: "Campaigns", value: "9", delta: "+2" },
  { label: "Call success rate", value: "87%", delta: "+4%" },
  { label: "Resolved rate", value: "96%", delta: "+3%" },
];

export const sampleCampaigns = [
  { name: "Renewal reminders", status: "Active", scheduled: "420", completed: "318" },
  { name: "Abandoned cart follow-up", status: "Completed", scheduled: "260", completed: "260" },
  { name: "NPS check-in", status: "In queue", scheduled: "180", completed: "0" },
];

/* ---------- Integrations ---------- */
export const tools = [
  { name: "Shopify", body: "Order details and delivery updates" },
  { name: "Stripe", body: "Invoice lookup, payment status and invoice links" },
  { name: "Slack", body: "Alerts in the channel you choose when a person is needed" },
  { name: "Vapi", body: "Phone numbers, inbound and outbound calls, call workflows" },
  { name: "Website crawl", body: "Point it at a URL and keep every page indexed" },
  { name: "File uploads", body: "PDFs, Markdown and text files as sources" },
];

export const platforms = ["Shopify", "WordPress", "Wix", "Framer", "Next.js", "React", "Plain HTML"];

/* ---------- Pricing ---------- */
export type PlanName = "Free" | "Hobby" | "Pro" | "Enterprise";

export type Plan = {
  name: PlanName;
  price: string;
  unit?: string;
  blurb: string;
  bestFor: string;
  cta: string;
  href: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    unit: "/month",
    blurb: "Try an AI assistant on one website and see what it handles.",
    bestFor: "Trying it out",
    cta: "Start free",
    href: links.getStarted,
    features: ["1 website", "1 teammate", "AI chat assistant", "Full conversation history", "Analytics dashboard"],
  },
  {
    name: "Hobby",
    price: "$25",
    unit: "/month",
    blurb: "Add phone calls, your own documents and your brand's look.",
    bestFor: "Small businesses",
    cta: "Choose Hobby",
    href: links.getStarted,
    features: ["1 website", "Up to 5 teammates", "AI voice agent and phone support", "Knowledge base files", "Widget customization", "Shopify integration"],
  },
  {
    name: "Pro",
    price: "$100",
    unit: "/month",
    blurb: "The full platform, with call campaigns and priority support.",
    bestFor: "Growing teams",
    cta: "Choose Pro",
    href: links.getStarted,
    featured: true,
    features: ["Everything in Hobby", "5 websites", "Multi-page website scraping", "Calling campaigns with response-rate tracking", "Extended agent actions", "Priority support"],
  },
  {
    name: "Enterprise",
    price: "Let's talk",
    blurb: "Higher limits and a workspace built around your organization.",
    bestFor: "Large organizations",
    cta: "Book a call",
    href: links.bookCall,
    features: ["White labeling", "Higher usage limits", "Customized dashboard", "Advanced integrations", "Remove Semolina branding", "Dedicated onboarding"],
  },
];

// [Free, Hobby, Pro, Enterprise]; true = ✓, false = –, string = value
export const compare: { group: string; rows: [string, (boolean | string)[]][] }[] = [
  { group: "Workspace", rows: [
    ["Websites connected", ["1", "1", "5", "Custom"]],
    ["Teammates", ["1", "5", "5", "Custom"]],
    ["Conversation history", [true, true, true, true]],
    ["Analytics dashboard", [true, true, true, true]],
  ] },
  { group: "Agent", rows: [
    ["AI customer assistant", [true, true, true, true]],
    ["Custom actions", [true, true, true, true]],
    ["Extended agent actions", [false, false, true, true]],
    ["Knowledge base files", [false, true, true, true]],
    ["Multi-page website scraping", [false, false, true, true]],
    ["Widget customization", [false, true, true, true]],
    ["Remove Semolina branding", [false, false, false, true]],
  ] },
  { group: "Voice", rows: [
    ["AI voice agent", [false, true, true, true]],
    ["Inbound and outbound calling", [false, true, true, true]],
  ] },
  { group: "Growth", rows: [
    ["Calling campaigns", [false, false, true, true]],
    ["Response-rate tracking", [false, false, true, true]],
  ] },
  { group: "Integrations", rows: [
    ["Shopify", [false, true, true, true]],
    ["Embed on any site", [true, true, true, true]],
    ["Advanced integrations", [false, false, false, true]],
  ] },
  { group: "Support", rows: [
    ["Email support", [true, true, true, true]],
    ["Priority support", [false, false, true, true]],
    ["Dedicated onboarding", [false, false, false, true]],
  ] },
];

// Add-ons requested by the Semolina team. Fill in `price` before launch.
export const addOns = [
  {
    name: "WhatsApp agent",
    body: "Put your Semolina agent on WhatsApp, so customers can get answers in the app they already use every day.",
    price: "[PRICE TBC]",
  },
  {
    name: "Website build",
    body: "No website yet, or ready for a new one? We build it for you with your AI agent already installed.",
    price: "[PRICE TBC]",
  },
  {
    name: "Extra website or phone line",
    body: "Need one more site or phone number than your plan includes? Add it without moving up a whole plan.",
    price: "[PRICE TBC]",
  },
  {
    name: "Remove “Powered by Semolina”",
    body: "Show only your brand in the chat widget. Included with Enterprise. Add it to Free, Hobby or Pro.",
    price: "[PRICE TBC]",
  },
];

/* ---------- Trust ---------- */
export const trust = [
  {
    title: "Your data stays in your workspace",
    body: "Every conversation, file and setting belongs to your organization. The widget only reads the sources you added.",
    cta: "Read the privacy policy",
    href: links.privacy,
  },
  {
    title: "Secure sign-in and team roles",
    body: "Sign-in runs on Clerk with organization roles, so teammates join your workspace instead of sharing a password.",
    cta: "See plans",
    href: "/pricing",
  },
  {
    title: "We never store card details",
    body: "Payments and invoices run through Dodo Payments. Manage your plan and download invoices from your dashboard.",
    cta: "Billing questions",
    href: "/pricing#billing-faq",
  },
];

/* ---------- FAQ (also used for FAQPage structured data) ---------- */
export const faqs = [
  { q: "Is Semolina an AI chatbot or an AI receptionist?", a: "Both. On your website it works as an AI chatbot in a chat widget you style yourself. On the phone, the AI voice agent answers inbound calls through Vapi like an AI receptionist. Chat and calls share one knowledge base and one inbox." },
  { q: "Is Semolina good for small businesses?", a: "Yes. The free plan covers one website with the AI chat assistant, and the $25 Hobby plan adds phone support, your own knowledge base files and widget customization. Setup is one script tag, with no developer needed." },
  { q: "What is Semolina?", a: "Semolina is an AI customer support agent for your website chat and your phone line. You train it on your own documents and website, and it answers customers, looks up orders and invoices through Shopify and Stripe, and hands the conversation to your team when a person is needed." },
  { q: "Do I need a developer to set it up?", a: "No. Going live means pasting one script tag into your site. The dashboard gives you the snippet already filled in, with versions for HTML, React, Next.js and plain JavaScript. There is no package to install and no build step." },
  { q: "Can the AI agent answer phone calls?", a: "Yes. The AI voice agent handles inbound and outbound calls through Vapi, using the same knowledge base and inbox as chat. Voice is included from the Hobby plan." },
  { q: "What happens when the AI can't answer?", a: "It hands the conversation to a person. Your team gets an alert in the Slack channel you choose and can take over mid-thread from the shared inbox." },
  { q: "What can I train it on?", a: "PDFs, docs, Markdown and text files, or a website link that Semolina crawls. With auto-retrain on, every edit to a source updates the agent." },
  { q: "Is there a free plan?", a: "Yes. One website, one teammate and the AI assistant on chat, with no card required. Voice, knowledge base files and widget customization need a paid plan." },
  { q: "What happens when I upgrade mid-cycle?", a: "The new plan applies immediately. You are charged the prorated difference and your billing date resets to the day of the change." },
  { q: "What happens when I downgrade?", a: "The switch applies immediately and the unused value of your current period is credited against future renewals." },
  { q: "What happens if I cancel?", a: "You keep full access until the end of the period you already paid for. After that the workspace drops back to the free plan, and your conversations stay." },
  { q: "What counts as a connected website?", a: "Each domain you install the widget on. Staging and production domains of the same site each count as one." },
  { q: "How do I pay or download invoices?", a: "Billing runs through Dodo Payments. The customer portal in your dashboard has payment methods, invoices and receipts." },
  { q: "Do you offer custom contracts?", a: "Yes, on Enterprise. It covers white labeling, higher limits, custom dashboards and a security review. Book a call and we will scope it with you." },
];

export const footer = [
  { title: "Product", items: [["Features", "/#features"], ["Integrations", "/#integrations"], ["Pricing", "/pricing"], ["AI phone agent", "/ai-phone-agent"], ["Agent marketplace", links.marketplace], ["Meet Mo", "/mo"]] },
  { title: "Solutions", items: [["Shopify stores", "/shopify"], ["SaaS & software", "/for/saas"], ["Service businesses", "/for/service-businesses"], ["Enterprise", links.bookCall]] },
  { title: "Resources", items: [["Blog", links.blog], ["FAQ", "/#faq"], ["Book a demo", links.bookCall]] },
  { title: "Legal", items: [["Privacy policy", links.privacy], ["Terms of service", links.terms], ["Refund policy", links.refund]] },
];
