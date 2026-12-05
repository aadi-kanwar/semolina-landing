// Landing pages for one audience or channel each. Every claim restates a fact
// from lib/content.ts (taken from semolina.io). Chats are labelled samples.
import { snippets, type PlanName } from "@/lib/content";

export type Card = { title: string; body: string };
export type Section = {
  eyebrow: string;
  ask: string;
  reply: string;
  sub?: string;
  cards?: Card[];
  code?: { label: string; text: string };
};
export type Solution = {
  id: string;
  path: string;
  name: string; // short name for breadcrumbs and related links
  blurb: string; // one line for related links
  title: string; // <title>
  description: string; // meta description, ≤ 160 chars
  pill: string;
  h1: string;
  lede: string;
  chat: { time: string; user: string; trace: string[]; agent: string };
  sections: Section[];
  plan: { ask: string; reply: string; sub: string; plans: PlanName[] };
  faqs: { q: string; a: string }[];
  related: string[]; // ids of other solutions; "pricing" and "mo" also allowed
};

const setupCards: Card[] = [
  { title: "Teach it", body: "Upload PDFs, docs, Markdown or text files, or paste your website link and let it crawl." },
  { title: "Make it yours", body: "Write a greeting and suggested questions, then pick the colour, icon and position." },
  { title: "Go live", body: "Copy the ready-made snippet from your dashboard and paste it into your site." },
];

export const solutions: Solution[] = [
  {
    id: "shopify",
    path: "/shopify",
    name: "Shopify stores",
    blurb: "Answers order and delivery questions from live Shopify data.",
    title: "AI Customer Support for Shopify Stores | Semolina",
    description:
      "An AI support agent for Shopify stores: it checks live orders, shares delivery updates and answers refund questions, then hands off to your team.",
    pill: "Shopify AI support · chat & voice",
    h1: "AI customer support for your Shopify store",
    lede:
      "Semolina connects to Shopify and answers your shoppers on website chat with live order data. Where is my order, when will it arrive, can I get a refund: it answers from your store, and calls in your team when a person should take over.",
    chat: {
      time: "22:15 · after hours",
      user: "Where is my order #4821?",
      trace: ['shopify.getOrder("4821")'],
      agent: "Found it. Order #4821 is out for delivery today.",
    },
    sections: [
      {
        eyebrow: "Order lookups",
        ask: "Can it actually see my orders?",
        reply: "Yes. It checks live Shopify orders before it answers.",
        sub: "Connect your store once. The agent looks up the order behind each question, so shoppers get a real answer instead of “please email us”.",
        cards: [
          { title: "Order status", body: "Tells customers where their order is, straight from Shopify." },
          { title: "Delivery updates", body: "Shares delivery updates as they happen." },
          { title: "Refund questions", body: "Answers refund questions from your own refund policy." },
        ],
      },
      {
        eyebrow: "Your store's knowledge",
        ask: "What about questions Shopify can't answer?",
        reply: "It learns the rest from your own store documents.",
        sub: "Sizing, shipping, returns, care guides: add them once and the AI chatbot answers from your facts only, not the open internet.",
        cards: [
          { title: "Upload your policies", body: "PDFs, docs, Markdown and text files become answers." },
          { title: "Crawl your store", body: "Paste your website link and it reads your pages. Multi-page scraping comes with Pro." },
          { title: "Stays current", body: "With auto-retrain on, every edit to a source updates the agent." },
        ],
      },
      {
        eyebrow: "Hand-off",
        ask: "What if a shopper needs a real person?",
        reply: "Your team gets a Slack alert and takes over mid-chat.",
        cards: [
          { title: "Slack alerts", body: "In the channel you choose, as soon as a person is needed." },
          { title: "One shared inbox", body: "Every chat and call, filtered by unresolved, escalated or resolved." },
          { title: "Your phone line too", body: "On Hobby and up, the AI voice agent answers your store's calls through Vapi." },
        ],
      },
      {
        eyebrow: "Setup",
        ask: "Do I need a developer to add it to Shopify?",
        reply: "No. Paste one script tag into your store.",
        sub: "Your dashboard gives you the snippet already filled in. No package to install and no build step.",
        cards: setupCards,
      },
    ],
    plan: {
      ask: "Which plan includes Shopify?",
      reply: "Shopify comes with Hobby, from $25 a month.",
      sub: "Try the AI chat assistant on the free plan first. Hobby connects Shopify and adds phone support, knowledge base files and widget customization.",
      plans: ["Free", "Hobby", "Pro"],
    },
    faqs: [
      { q: "Which Semolina plan includes the Shopify integration?", a: "Hobby ($25 a month), Pro ($100 a month) and Enterprise. The free plan includes the AI chat assistant on one website, without Shopify." },
      { q: "Can the AI agent track orders for my customers?", a: "Yes. With Shopify connected, it looks up order details and delivery updates when a customer asks, and replies in the chat." },
      { q: "Can it handle refund requests?", a: "It answers refund questions from your own refund policy. Anything that needs a decision goes to your team through a Slack alert, and they can take over the conversation." },
      { q: "Does it work with my Shopify theme?", a: "Yes. The chat widget is added with one script tag, so it works on Shopify like on any other website. On Hobby and up you set its greeting, colour, icon and position from the dashboard." },
      { q: "Can it answer my store's phone line too?", a: "Yes, on Hobby and up. The AI voice agent answers calls through Vapi using the same knowledge as chat, and calls land in the same inbox." },
    ],
    related: ["ai-phone-agent", "saas", "pricing", "mo"],
  },
  {
    id: "ai-phone-agent",
    path: "/ai-phone-agent",
    name: "AI phone agent",
    blurb: "Answers and makes business calls through Vapi.",
    title: "AI Phone Agent & AI Receptionist for Business Calls | Semolina",
    description:
      "Semolina's AI phone agent answers inbound calls, makes outbound calls and runs call campaigns through Vapi, using the same knowledge as your website chat.",
    pill: "AI voice agent · inbound & outbound",
    h1: "An AI phone agent that answers your business calls",
    lede:
      "Semolina's AI voice agent picks up inbound calls and makes outbound ones through Vapi. It answers from the same knowledge as your website chat, works like an AI receptionist when you're busy, and every call lands in the same inbox.",
    chat: {
      time: "08:52 · inbound call",
      user: "Hi, do you have parking near you?",
      trace: ["vapi · inbound call", 'knowledge.search("parking")'],
      agent: "Yes, there's free parking behind the building. Anything else?",
    },
    sections: [
      {
        eyebrow: "Inbound calls",
        ask: "What happens when I can't get to the phone?",
        reply: "The AI phone agent picks up and answers.",
        sub: "It answers callers from your own documents and website, so the phone doesn't just ring out while you're busy.",
        cards: [
          { title: "Answers from your facts", body: "Hours, prices, policies: whatever you added to its knowledge base." },
          { title: "Gets callers booked", body: "Hands bookings off to your appointment link." },
          { title: "Brings in a person", body: "When someone should take over, your team gets a Slack alert." },
        ],
      },
      {
        eyebrow: "Outbound calls and campaigns",
        ask: "Can it call customers for me?",
        reply: "Yes. It makes outbound calls and runs call campaigns.",
        sub: "Schedule calls for reminders or follow-ups and track scheduled versus completed. Call campaigns come with Pro.",
        cards: [
          { title: "Reminders and follow-ups", body: "Schedule a campaign once and the agent works through the list." },
          { title: "Response-rate tracking", body: "See how each calling campaign is doing, on Pro and Enterprise." },
          { title: "Call success rate", body: "Call results sit in the analytics dashboard next to your chats." },
        ],
      },
      {
        eyebrow: "One inbox",
        ask: "Will calls end up in yet another tool?",
        reply: "No. Calls and chats share one inbox and one knowledge base.",
        cards: [
          { title: "Same knowledge", body: "Train it once, and chat and phone answer the same way." },
          { title: "Same inbox", body: "Filter calls and chats by unresolved, escalated or resolved." },
          { title: "Analytics included", body: "Conversations, resolved rate, call success rate and campaign spend." },
        ],
      },
      {
        eyebrow: "Setup",
        ask: "How do I set up the phone line?",
        reply: "Connect Vapi and your agent picks up the phone.",
        cards: [
          { title: "Connect Vapi", body: "Phone numbers, inbound and outbound calls, and call workflows run through Vapi." },
          { title: "Reuse your knowledge", body: "The voice agent answers from the documents and pages you already added for chat." },
          { title: "Watch the calls", body: "Every call shows up in the shared inbox next to your chats." },
        ],
      },
    ],
    plan: {
      ask: "Which plan has the AI voice agent?",
      reply: "Voice comes with Hobby, from $25 a month.",
      sub: "Hobby adds the AI voice agent with inbound and outbound calling. Pro adds calling campaigns with response-rate tracking.",
      plans: ["Hobby", "Pro", "Enterprise"],
    },
    faqs: [
      { q: "What is an AI phone agent?", a: "An AI that answers and makes phone calls for your business. Semolina's voice agent runs through Vapi, answers from your own documents and website, and hands the conversation to your team when a person is needed." },
      { q: "Can Semolina work as an AI receptionist?", a: "Yes. It answers inbound calls when you're busy, answers common questions from your knowledge base and hands bookings off to your appointment link." },
      { q: "Can it make outbound calls?", a: "Yes. Hobby includes inbound and outbound calling. Pro adds scheduled call campaigns for reminders and follow-ups, with response-rate tracking." },
      { q: "Which plan includes phone support?", a: "Hobby ($25 a month), Pro ($100 a month) and Enterprise. The free plan covers website chat only." },
      { q: "Do calls and chats share the same knowledge?", a: "Yes. The voice agent uses the same knowledge base as chat, and calls land in the same inbox." },
    ],
    related: ["services", "shopify", "pricing", "mo"],
  },
  {
    id: "saas",
    path: "/for/saas",
    name: "SaaS & software",
    blurb: "Checks Stripe invoices and escalates tricky tickets.",
    title: "AI Customer Support for SaaS & Software Companies | Semolina",
    description:
      "Answer SaaS billing and product questions with an AI support agent trained on your docs. It checks Stripe invoices and escalates to your team in Slack.",
    pill: "AI support for software teams",
    h1: "AI customer support for SaaS teams",
    lede:
      "Semolina answers your users on website chat from your own docs, checks invoices and payment status in Stripe, and passes anything unclear to your team in Slack. Add it to your React or Next.js app with one snippet.",
    chat: {
      time: "09:12 · Monday",
      user: "Was my last invoice paid?",
      trace: ["stripe.invoiceStatus()"],
      agent: "Yes, your latest invoice is paid. Here's the invoice link.",
    },
    sections: [
      {
        eyebrow: "Billing questions",
        ask: "Billing questions clog our help desk. Can it help?",
        reply: "Yes. It checks Stripe before it answers.",
        cards: [
          { title: "Invoice lookups", body: "Finds the invoice the customer is asking about." },
          { title: "Payment status", body: "Tells customers whether a payment went through." },
          { title: "Invoice links", body: "Sends customers their invoice link in the chat." },
        ],
      },
      {
        eyebrow: "Product questions",
        ask: "Can it answer from our docs?",
        reply: "Yes. It learns from your help docs and website.",
        cards: [
          { title: "Docs and files", body: "PDFs, docs, Markdown and text files." },
          { title: "Help center crawl", body: "Paste a link and it reads your pages. Multi-page scraping comes with Pro." },
          { title: "Auto-retrain", body: "Edit a doc and the agent is current the same minute." },
        ],
      },
      {
        eyebrow: "Escalation",
        ask: "What about the tricky tickets?",
        reply: "Anything ambiguous goes straight to your team.",
        cards: [
          { title: "Slack alerts", body: "In the channel you choose, the moment a person is needed." },
          { title: "Take over mid-thread", body: "Anyone on the team can step into the conversation." },
          { title: "Shared inbox", body: "Filter by unresolved, escalated or resolved." },
        ],
      },
      {
        eyebrow: "Install",
        ask: "Will it fit our stack?",
        reply: "One snippet for React, Next.js, HTML or JavaScript.",
        sub: "No package to install and no build step. The dashboard fills in your organization ID for you.",
        code: { label: "Next.js", text: snippets["Next.js"] },
      },
    ],
    plan: {
      ask: "Which plan fits a SaaS team?",
      reply: "Start free, then add teammates and docs as you grow.",
      sub: "Hobby covers one website and up to 5 teammates with knowledge base files. Pro covers 5 websites, multi-page website scraping and extended agent actions.",
      plans: ["Free", "Hobby", "Pro"],
    },
    faqs: [
      { q: "Can Semolina look up Stripe invoices?", a: "Yes. It looks up invoices and payment status in Stripe and can send customers their invoice link in the chat." },
      { q: "How do we install it in a React or Next.js app?", a: "Paste one snippet. The dashboard gives you ready-made versions for React, Next.js, HTML and plain JavaScript, with no package to install." },
      { q: "What happens with questions it can't answer?", a: "It hands the conversation to a person. Your team gets an alert in the Slack channel you choose and can take over from the shared inbox." },
      { q: "Can we train it on our help center?", a: "Yes. Add your help center link and Semolina crawls it, or upload PDFs, docs, Markdown and text files. Multi-page website scraping comes with Pro." },
      { q: "How many teammates can use the inbox?", a: "One on Free, up to five on Hobby and Pro, and a custom number on Enterprise." },
    ],
    related: ["shopify", "ai-phone-agent", "pricing", "mo"],
  },
  {
    id: "services",
    path: "/for/service-businesses",
    name: "Service businesses",
    blurb: "An AI receptionist for calls, chat and bookings.",
    title: "AI Receptionist for Service Businesses | Semolina",
    description:
      "An AI receptionist for clinics, salons, studios and repair shops. Semolina answers calls and website chat, shares your booking link and sends reminders.",
    pill: "AI receptionist · calls & chat",
    h1: "An AI receptionist for your service business",
    lede:
      "When you're busy with a customer, the phone still rings. Semolina answers it, answers your website chat too, hands bookings off to your appointment link and calls customers for reminders.",
    chat: {
      time: "09:10 · Saturday booking",
      user: "Can I book a slot this Saturday?",
      trace: ["booking link shared"],
      agent: "Absolutely! Pick any open Saturday slot with this booking link.",
    },
    sections: [
      {
        eyebrow: "Phone calls",
        ask: "I can't answer the phone while I'm with a client.",
        reply: "That's the job. Semolina picks up for you.",
        cards: [
          { title: "Answers inbound calls", body: "The AI voice agent answers through Vapi, on Hobby and up." },
          { title: "Knows your business", body: "Prices, hours and services, from the documents and pages you add." },
          { title: "Calls you in when needed", body: "Your team gets a Slack alert when a person should take over." },
        ],
      },
      {
        eyebrow: "Bookings",
        ask: "Can it get customers booked in?",
        reply: "Yes. It hands every booking off to your appointment link.",
        cards: [
          { title: "Booking link in the chat", body: "Customers pick a slot in the booking tool you already use." },
          { title: "Questions before booking", body: "Hours, prices and location, answered from your own information." },
          { title: "Website chat on every plan", body: "The free plan includes the AI chat assistant on one website." },
        ],
      },
      {
        eyebrow: "Reminders",
        ask: "What about reminders and follow-ups?",
        reply: "Run outbound call campaigns for them.",
        sub: "Schedule reminder and follow-up calls, then track scheduled versus completed. Call campaigns come with Pro.",
        cards: [
          { title: "Reminder calls", body: "Schedule them once and the agent makes the calls." },
          { title: "Follow-ups", body: "Check in with customers after a visit." },
          { title: "Track results", body: "Scheduled, completed and response rate on your dashboard." },
        ],
      },
      {
        eyebrow: "Setup",
        ask: "I'm not technical. Can I set this up?",
        reply: "Yes. Setup takes an afternoon.",
        sub: "It works on WordPress, Wix, Framer, Shopify or plain HTML: you paste one script tag.",
        cards: setupCards,
      },
    ],
    plan: {
      ask: "Which plan do I need?",
      reply: "Phone answering starts on Hobby, $25 a month.",
      sub: "Free covers website chat on one website. Hobby adds the AI voice agent for calls. Pro adds call campaigns for reminders.",
      plans: ["Free", "Hobby", "Pro"],
    },
    faqs: [
      { q: "What does an AI receptionist do?", a: "It answers your phone and website chat when you can't, answers common questions from your own information, gets customers to your booking link and calls in a person when needed. Semolina does this with an AI voice agent and a chat widget." },
      { q: "Can it book appointments?", a: "It hands bookings off to your appointment link, so customers pick a slot in the booking tool you already use." },
      { q: "Can it send appointment reminders?", a: "Yes, by phone. On Pro, outbound call campaigns let you schedule reminder and follow-up calls and track how many were completed." },
      { q: "Does it work with my website builder?", a: "Yes. The chat widget is one script tag, so it works on WordPress, Wix, Framer, Shopify or plain HTML." },
      { q: "How much does an AI receptionist cost with Semolina?", a: "Website chat is free on one website. Phone answering starts with Hobby at $25 a month, and call campaigns come with Pro at $100 a month." },
    ],
    related: ["ai-phone-agent", "shopify", "pricing", "mo"],
  },
];

export const extraLinks: Record<string, { name: string; path: string; blurb: string }> = {
  pricing: { name: "Pricing", path: "/pricing", blurb: "Free, Hobby $25, Pro $100 and Enterprise, compared." },
  mo: { name: "Meet Mo", path: "/mo", blurb: "Watch Semolina's AI agent run a front desk." },
};

export function relatedLinks(ids: string[]) {
  return ids.map((id) => {
    const s = solutions.find((x) => x.id === id);
    return s ? { name: s.name, path: s.path, blurb: s.blurb } : extraLinks[id];
  });
}
