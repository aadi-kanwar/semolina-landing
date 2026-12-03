// All facts below come from semolina.io (home, pricing, marketplace, blog).
// Ask/Reply lines are the Semolina Dialogue framing around those facts.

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
  { label: "Product", href: "#product" },
  { label: "Solutions", href: "#solutions" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Resources", href: links.blog },
  { label: "Pricing", href: "#pricing" },
];

export const integrations = ["Shopify", "Stripe", "Slack", "Vapi", "HTML", "React", "Next.js", "JavaScript"];

export const screens = [
  {
    eyebrow: "Knowledge base",
    title: "Train the agent on what you already have",
    body: "Drop in PDFs, docs, and text files, or point Semolina at a URL and let it crawl. Turn auto-retrain on and every edit to a source rebuilds the agent.",
    kind: "kb" as const,
  },
  {
    eyebrow: "Widget",
    title: "A chat widget you configure, not rebuild",
    body: "Greeting, suggested questions, launcher icon, colour, and position — edited in a form with a live preview, deployed to your site without a release.",
    kind: "widget" as const,
  },
  {
    eyebrow: "Conversations",
    title: "One inbox, and a human takeover that actually works",
    body: "Chat and voice threads land in the same place. Filter by unresolved, escalated, or resolved, jump in mid-thread, and mark it done.",
    kind: "inbox" as const,
  },
  {
    eyebrow: "Actions",
    title: "An agent that can do things, not only answer",
    body: "Connect Shopify, Stripe, Slack, or Vapi and the agent looks up an order, checks an invoice, pings a channel, or picks up the phone.",
    kind: "actions" as const,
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

export const solutions = [
  { eyebrow: "Ecommerce", body: "Order status, delivery updates, and refunds answered from your live Shopify data — not a canned macro.", tool: "shopify" },
  { eyebrow: "SaaS", body: "Invoice lookups and payment questions resolved against Stripe, with anything ambiguous escalated to a human.", tool: "stripe" },
  { eyebrow: "Services", body: "Inbound and outbound voice through Vapi, with bookings handed off to your appointment link.", tool: "vapi" },
];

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

export const pillars = [
  { title: "Grounded in your sources, not the open web", body: "Every answer is retrieved from the files and pages you uploaded. Change a source, retrain, and the agent is current the same minute." },
  { title: "It resolves, escalates, or calls", body: "The agent takes the action itself where it can — order lookup, invoice status, booking link — and hands the thread to a human the moment it can't." },
  { title: "Chat and voice from one workspace", body: "The widget on your site and the phone line through Vapi share the same knowledge base, the same actions, and the same inbox." },
];

export const steps = [
  {
    step: "Step 1",
    title: "Feed it your knowledge",
    items: ["Upload PDFs, docs, and text files, or add a website to crawl", "Watch each source move to Trained in the dashboard", "Leave auto-retrain on so edits never go stale"],
  },
  {
    step: "Step 2",
    title: "Shape the agent",
    items: ["Write the greeting and the three suggested questions", "Set colour, launcher, and position with a live preview", "Connect Shopify, Stripe, Slack, or Vapi under Actions"],
  },
  {
    step: "Step 3",
    title: "Paste one script tag",
    items: ["Copy the snippet for HTML, React, Next.js, or plain JavaScript", "Deploy — no package to install, no build step to change", "Answer the first real conversation from your inbox"],
  },
];

export const capabilities = [
  { title: "Analytics with nothing to instrument", body: "Conversation volume, resolved rate, call success rate, and campaign spend — all read straight from the workspace." },
  { title: "Call campaigns", body: "Schedule outbound calls, then track scheduled versus completed per campaign." },
  { title: "Auto-retrain", body: "Sources re-index on change, so the agent never quotes a policy you already rewrote." },
  { title: "Escalation to Slack", body: "The moment a thread needs a person, the channel you picked gets the alert." },
  { title: "Agent marketplace", body: "Install a ready-made support agent instead of writing the prompt yourself." },
];

export type Plan = {
  name: string;
  price: string;
  unit?: string;
  blurb: string;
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
    blurb: "Put an AI assistant on one site and see what it resolves.",
    cta: "Get started",
    href: links.getStarted,
    features: ["1 website connected", "1 teammate", "AI customer assistant on chat", "Full conversation history"],
  },
  {
    name: "Hobby",
    price: "$25",
    unit: "/month",
    blurb: "Voice, knowledge base, and a customizable widget for a growing team.",
    cta: "Get Hobby",
    href: links.getStarted,
    features: ["1 website connected", "Up to 5 teammates", "AI voice agent and phone support", "Knowledge base files and widget customization"],
  },
  {
    name: "Pro",
    price: "$100",
    unit: "/month",
    blurb: "Everything in the platform, including campaigns and priority support.",
    cta: "Get Pro",
    href: links.getStarted,
    featured: true,
    features: [
      "Everything in Hobby",
      "5 websites with multi-page scraping to train your agent",
      "Add up to 5 members to your workspace",
      "Calling campaigns with response-rate tracking",
      "More actions to integrate with your agents",
    ],
  },
  {
    name: "Enterprise",
    price: "Let's talk",
    blurb: "White label, higher limits, and a workspace shaped around your org.",
    cta: "Book a call →",
    href: links.bookCall,
    features: ["White labeling available", "Higher usage limits", "Customized dashboard", "Advanced integrations"],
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

export const platforms = ["Shopify", "WordPress", "Wix", "Next.js", "React", "Framer", "Stripe", "Meta"];

export const billingPoints = [
  { title: "Organization workspaces", body: "Sign-in and roles run on Clerk, so teammates join an organization instead of sharing a login." },
  { title: "Self-serve billing", body: "Upgrade, downgrade, and pull invoices from the Dodo Payments customer portal inside the dashboard." },
  { title: "Enterprise scoping", body: "White labeling, higher limits, a customized dashboard, and a security review are scoped on a call." },
];

export const tools = [
  { name: "Vapi", body: "Voice calls, phone numbers, outbound calling, workflows" },
  { name: "Shopify", body: "Retrieve and display orders, delivery updates" },
  { name: "Stripe", body: "Invoice lookup, payment status, invoice links" },
  { name: "Slack", body: "Escalation alerts in the channel of your choice" },
  { name: "Website crawl", body: "Point at a URL and keep every page indexed" },
  { name: "File uploads", body: "PDFs, Markdown, and text as first-class sources" },
];

export const trust = [
  { title: "Your data stays scoped to your workspace", body: "Every conversation, file, and setting is keyed to your organization, and the widget only ever reads the sources you added.", cta: "Read the privacy policy", href: links.privacy },
  { title: "Managed auth and billing", body: "Sign-in runs on Clerk with organization-level roles. Payments and invoices run through Dodo Payments — we never store card details.", cta: "See pricing", href: "#pricing" },
  { title: "Enterprise review on request", body: "White labeling, higher limits, custom dashboards, and a security review are scoped on an enterprise plan.", cta: "Talk to us", href: links.bookCall },
];

// Quotes as shown on semolina.io/pricing. Shown in placeholder cards until confirmed as real customers.
export const testimonials = [
  { quote: "The Semolina team is building a product our business has been needing for years. Modern features, flexible workflows, without sacrificing reporting.", name: "Marc Weems", role: "Head of Revenue, Halcyon" },
  { quote: "We moved off Zendesk in a week. The agent already knew our policies, so the first month of tickets closed themselves.", name: "Ann Doria", role: "Support Lead, Ellucian" },
  { quote: "Pricing that does not punish us for growing. We connected the storefront, turned on voice, and our response time halved.", name: "Jesse Patera", role: "COO, Acme Inc." },
];

export const faqs = [
  { q: "What happens when I upgrade mid-cycle?", a: "The new plan applies immediately. You are charged the prorated difference and your billing date resets to the day of the change." },
  { q: "What happens when I downgrade?", a: "The switch applies immediately and the unused value of your current period is credited against future renewals." },
  { q: "What happens if I cancel?", a: "You keep full access until the end of the period you already paid for. After that the workspace drops back to the free plan — your conversations stay." },
  { q: "What counts as a connected website?", a: "Each domain you install the widget on. Staging and production domains of the same site each count as one." },
  { q: "Is there a free plan?", a: "Yes. One website, one teammate, and the AI assistant on chat, with no card required. Voice, knowledge base files, and widget customization need a paid plan." },
  { q: "Can I change how I pay or download invoices?", a: "Billing runs through Dodo Payments. The customer portal in your dashboard has payment methods, invoices, and receipts." },
  { q: "Do you offer custom contracts?", a: "Enterprise plans cover white labeling, higher limits, custom dashboards, and security review. Book a call and we will scope it." },
];

export const footer = [
  { title: "Product", items: [["Widget", "#product"], ["Voice", "#product"], ["Analytics", "#analytics"]] },
  { title: "Company", items: [["Careers", "#"], ["Pricing", "#pricing"], ["Case studies", "#"]] },
  { title: "Legal & compliance", items: [["Privacy policy", links.privacy], ["Terms of service", links.terms], ["Refund policy", links.refund]] },
  { title: "Resources", items: [["Blog", links.blog], ["Book a demo", links.bookCall]] },
];
