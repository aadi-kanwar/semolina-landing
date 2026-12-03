import type { MoMood, MoMove, MoPose } from "./MoStage";

type Act = MoMove | MoPose;

// Every capability below is stated on semolina.io. Customer chats are labelled samples.

export type Chapter = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  line: string;
  move: Act;
  mood?: MoMood;
  tag?: string;
  phoneRings?: boolean;
};

export const chapters: Chapter[] = [
  {
    id: "hello",
    kicker: "Shift starts now",
    title: "Meet Mo. Your new front desk.",
    body: "I'm the friendly robot behind Semolina's AI agent. I sit on your website chat and your phone line, answer your customers, and only call you over when it really needs a human. You keep doing what you do best.",
    line: "Hi! I'm Mo, your Semolina agent.",
    move: "Wave",
  },
  {
    id: "learn",
    kicker: "Before my first shift",
    title: "I study your business, not the internet.",
    body: "Hand me your PDFs, docs and text files, or just your website link and I'll crawl it. I answer from your facts only. Change your price list, turn on auto-retrain, and I'm up to date the same minute.",
    line: "Reading your price list… done!",
    move: "Sitting",
  },
  {
    id: "calls",
    kicker: "Ring ring",
    title: "I pick up the phone, too.",
    body: "Website chat and phone calls, from the same knowledge and into one inbox. Through Vapi I take inbound calls and make outbound ones, so the phone never just rings out.",
    line: "Ring ring? Got it!",
    move: "Phone",
    tag: "Voice comes with Hobby and Pro",
    phoneRings: true,
  },
  {
    id: "lookups",
    kicker: "Real answers",
    title: "I look things up for real.",
    body: "Connect Shopify and I check live orders and delivery updates. Connect Stripe and I check invoices and payment status, and send the invoice link. No guessing, no canned replies.",
    line: "Order #4821? Out for delivery today!",
    move: "ThumbsUp",
  },
  {
    id: "book",
    kicker: "Bookings",
    title: "I get customers booked in.",
    body: "Someone wants an appointment? I hand them your booking link right in the conversation, while you're still with the customer in front of you.",
    line: "That's where I come in!",
    move: "Present",
  },
  {
    id: "handoff",
    kicker: "Knowing my limits",
    title: "I know when to get you.",
    body: "Some things need a person. I ping your team in the Slack channel you choose, and anyone can jump into the conversation mid-thread. Nobody gets left hanging.",
    line: "Hmm, this one's for a human.",
    move: "No",
    mood: "sad",
  },
  {
    id: "campaigns",
    kicker: "Outbound",
    title: "I make the calls you never get to.",
    body: "Renewal reminders, follow-ups, check-ins. Schedule an outbound call campaign and watch scheduled versus completed fill in on your dashboard.",
    line: "Reminder calls? On my way!",
    move: "Running",
    tag: "Call campaigns come with Pro",
  },
];

export type Ticket = {
  id: string;
  channel: "Chat" | "Call";
  time: string;
  who: string;
  ask: string;
  reply: string;
  trace: string[];
  outcome: "mo" | "team";
  move: Act;
  mood?: MoMood;
};

export const tickets: Ticket[] = [
  {
    id: "t1", channel: "Chat", time: "21:40", who: "Priya",
    ask: "Are you open on Sundays?",
    reply: "We are! Sunday hours are in your opening-times doc: 10:00 to 16:00. Want the booking link?",
    trace: ["knowledge.search(\"opening hours\")", "reply sent"],
    outcome: "mo", move: "Yes",
  },
  {
    id: "t2", channel: "Chat", time: "22:15", who: "Jon",
    ask: "Where is my order #4821?",
    reply: "Found it. Order #4821 is out for delivery today.",
    trace: ["shopify.getOrder(\"4821\")", "reply sent"],
    outcome: "mo", move: "ThumbsUp",
  },
  {
    id: "t3", channel: "Call", time: "08:52", who: "Caller",
    ask: "Hi, do you have parking near you?",
    reply: "Yes, there's free parking behind the building. Anything else I can help with?",
    trace: ["vapi.call(inbound)", "knowledge.search(\"parking\")"],
    outcome: "mo", move: "ThumbsUp",
  },
  {
    id: "t4", channel: "Chat", time: "09:10", who: "Maya",
    ask: "Can I book a slot this Saturday?",
    reply: "Absolutely! Pick any open Saturday slot here: your booking link.",
    trace: ["knowledge.search(\"booking\")", "booking link shared"],
    outcome: "mo", move: "Present",
  },
  {
    id: "t5", channel: "Chat", time: "11:30", who: "Sam",
    ask: "I was charged twice for one invoice.",
    reply: "I can see two payments on that invoice. I've alerted the billing team. They'll pick this up right here.",
    trace: ["stripe.getInvoice()", "slack.alert(#billing)"],
    outcome: "team", move: "No", mood: "sad",
  },
  {
    id: "t6", channel: "Call", time: "13:05", who: "Caller",
    ask: "I'd like to talk to the manager, please.",
    reply: "Of course. I've let the team know and someone will take over this conversation.",
    trace: ["vapi.call(inbound)", "slack.alert(#front-desk)"],
    outcome: "team", move: "Wave",
  },
];

export const moves: { move: Act; label: string; img?: string; mood?: MoMood }[] = [
  { move: "Wave", label: "Wave", img: "/mo/mo-wave.webp" },
  { move: "ThumbsUp", label: "Thumbs up", img: "/mo/mo-thumbsup.webp" },
  { move: "Jump", label: "Jump", img: "/mo/mo-jump.webp", mood: "surprised" },
  { move: "Sitting", label: "Sit", img: "/mo/mo-sitting.webp" },
  { move: "Dance", label: "Dance" },
  { move: "Phone", label: "On a call" },
  { move: "Point", label: "Point" },
  { move: "Shy", label: "Shy" },
  { move: "Yes", label: "Nod" },
  { move: "No", label: "Shake", mood: "sad" },
];

export const pokes: { move: Act; mood?: MoMood; line: string }[] = [
  { move: "Jump", mood: "surprised", line: "Whoa! Hello there!" },
  { move: "Wave", line: "Need something? I'm right here." },
  { move: "Shy", line: "Hey, that tickles!" },
  { move: "ThumbsUp", line: "Ready when you are." },
  { move: "Dance", line: "Nobody's waiting? Dance break!" },
];
