import type { MoMood, MoMove, MoPose } from "./MoStage";
import voice from "./voice-lines.json";

// Every capability below is stated on semolina.io. Front-desk chats are labelled samples.
// Spoken lines live in voice-lines.json and are recorded in Mo's voice (Kokoro am_puck).

export type Act = MoMove | MoPose;
export type LineId = keyof typeof voice;
export const lineText = (id: LineId) => voice[id].text;
export const lineAudio = (id: LineId) => `/mo/voice/${id}.mp3`;

export type Toast = { icon: string; title: string; meta: string; tone?: "ok" | "alert" | "call" };

export type Chapter = {
  id: LineId;
  kicker: string;
  title: string;
  body: string;
  move: Act;
  mood?: MoMood;
  tag?: string;
  toasts: Toast[];
};

export const chapters: Chapter[] = [
  {
    id: "hello",
    kicker: "Shift starts now",
    title: "Hi, I'm Mo.",
    body: "I'm Semolina's AI front desk agent, an AI receptionist for your website chat and your phone line. I answer your customers, and only call you over when it really needs a human. You keep doing what you do best.",
    move: "Wave",
    toasts: [
      { icon: "●", title: "Mo is online", meta: "Website chat · Phone line", tone: "ok" },
    ],
  },
  {
    id: "learn",
    kicker: "Before my first shift",
    title: "I study your business, not the internet.",
    body: "Hand me your PDFs, docs and text files, or just your website link. I answer from your facts only. Update your price list with auto-retrain on, and I'm current the same minute.",
    move: "Yes",
    toasts: [
      { icon: "✓", title: "price-list.pdf", meta: "Trained", tone: "ok" },
      { icon: "✓", title: "opening-hours.md", meta: "Trained", tone: "ok" },
      { icon: "↻", title: "yourbusiness.com", meta: "Crawling…" },
    ],
  },
  {
    id: "calls",
    kicker: "Ring ring",
    title: "I pick up the phone, too.",
    body: "Website chat and phone calls, from the same knowledge and into one inbox. Through Vapi I take inbound calls and make outbound ones, so the phone never just rings out.",
    move: "Wave",
    mood: "surprised",
    tag: "Voice comes with Hobby and Pro",
    toasts: [
      { icon: "☎", title: "Incoming call", meta: "Answered by Mo", tone: "call" },
    ],
  },
  {
    id: "lookups",
    kicker: "Real answers",
    title: "I look things up for real.",
    body: "Connect Shopify and I check live orders and delivery updates. Connect Stripe and I check invoices and payment status, and send the invoice link. No guessing.",
    move: "ThumbsUp",
    toasts: [
      { icon: "→", title: "shopify.getOrder(4821)", meta: "Out for delivery" },
      { icon: "→", title: "stripe.invoiceStatus()", meta: "Paid", tone: "ok" },
    ],
  },
  {
    id: "book",
    kicker: "Bookings",
    title: "I get customers booked in.",
    body: "Someone wants an appointment? I hand them your booking link right in the conversation, while you're still with the customer in front of you.",
    move: "Present",
    toasts: [
      { icon: "✓", title: "Booking link sent", meta: "Saturday · Maya", tone: "ok" },
    ],
  },
  {
    id: "handoff",
    kicker: "Knowing my limits",
    title: "I know when to get you.",
    body: "Some things need a person. I ping your team in the Slack channel you choose, and anyone can jump into the conversation mid-thread. Nobody gets left hanging.",
    move: "No",
    mood: "sad",
    toasts: [
      { icon: "!", title: "slack · #front-desk", meta: "Mo needs a human", tone: "alert" },
    ],
  },
  {
    id: "campaigns",
    kicker: "Outbound",
    title: "I make the calls you never get to.",
    body: "Renewal reminders, follow-ups, check-ins. Schedule an outbound call campaign and watch scheduled versus completed fill in on your dashboard.",
    move: "Running",
    tag: "Call campaigns come with Pro",
    toasts: [
      { icon: "☎", title: "Renewal reminders", meta: "318 of 420 done", tone: "call" },
    ],
  },
];

export type Ticket = {
  id: LineId;
  channel: "Chat" | "Call";
  time: string;
  who: string;
  ask: string;
  trace: string[];
  outcome: "mo" | "team";
  move: Act;
  mood?: MoMood;
};

export const tickets: Ticket[] = [
  { id: "t1", channel: "Chat", time: "21:40", who: "Priya", ask: "Are you open on Sundays?", trace: ["knowledge.search(\"opening hours\")"], outcome: "mo", move: "Yes" },
  { id: "t2", channel: "Chat", time: "22:15", who: "Jon", ask: "Where is my order #4821?", trace: ["shopify.getOrder(\"4821\")"], outcome: "mo", move: "ThumbsUp" },
  { id: "t3", channel: "Call", time: "08:52", who: "Caller", ask: "Hi, do you have parking near you?", trace: ["vapi · inbound call", "knowledge.search(\"parking\")"], outcome: "mo", move: "Yes" },
  { id: "t4", channel: "Chat", time: "09:10", who: "Maya", ask: "Can I book a slot this Saturday?", trace: ["booking link shared"], outcome: "mo", move: "Present" },
  { id: "t5", channel: "Chat", time: "11:30", who: "Sam", ask: "I was charged twice for one invoice.", trace: ["stripe.getInvoice()", "slack.alert(#billing)"], outcome: "team", move: "No", mood: "sad" },
  { id: "t6", channel: "Call", time: "13:05", who: "Caller", ask: "I'd like to talk to the manager, please.", trace: ["vapi · inbound call", "slack.alert(#front-desk)"], outcome: "team", move: "Shy" },
];

// Little things Mo does on his own when nothing new is happening.
export const fidgets: { move: Act; mood?: MoMood }[] = [
  { move: "Yes" },
  { move: "Wave" },
  { move: "ThumbsUp" },
  { move: "Jump", mood: "surprised" },
  { move: "Shy" },
];

// Plain answers for search and for visitors who want the facts. Links point to the detail pages.
export const moFaqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  { q: "What is Mo?", a: "Mo is Semolina's AI agent. Mo works your front desk on website chat and on the phone: answering customers from your own documents and website, looking things up, and handing the conversation to your team when a person is needed.", link: { label: "See how Semolina works", href: "/" } },
  { q: "Can Mo answer phone calls?", a: "Yes. On Hobby and up, Mo answers inbound calls and makes outbound ones through Vapi, like an AI receptionist. Calls land in the same inbox as chats.", link: { label: "AI phone agent", href: "/ai-phone-agent" } },
  { q: "Can Mo look up orders and invoices?", a: "Yes. Connect Shopify and Mo checks order details and delivery updates. Connect Stripe and Mo checks invoices and payment status, and sends the invoice link.", link: { label: "AI support for Shopify stores", href: "/shopify" } },
  { q: "Can Mo book appointments?", a: "Mo hands bookings off to your appointment link, so customers pick a slot in the booking tool you already use.", link: { label: "AI receptionist for service businesses", href: "/for/service-businesses" } },
  { q: "How much does Mo cost?", a: "Mo is free on website chat for one website. Phone calls start on Hobby at $25 a month, and outbound call campaigns come with Pro at $100 a month.", link: { label: "Compare plans", href: "/pricing" } },
];
