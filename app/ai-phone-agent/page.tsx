import { SolutionPage } from "@/components/SolutionPage";
import { pageMeta } from "@/lib/seo";
import { solutions } from "@/lib/solutions";

const s = solutions.find((x) => x.id === "ai-phone-agent")!;

export const metadata = pageMeta({
  path: s.path,
  title: s.title,
  description: s.description,
  image: "/og/ai-phone-agent.png",
  imageAlt: s.h1,
});

export default function Page() {
  return <SolutionPage s={s} />;
}
