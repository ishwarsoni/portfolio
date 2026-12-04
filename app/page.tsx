import { Metadata } from "next";
import WukongExperience from "@/components/wukong/WukongExperience";

export const metadata: Metadata = {
  title: "Ishwar Soni — AI Engineer",
  description:
    "Ishwar Soni, AI Engineer — I build practical AI systems that turn complex data into useful intelligence. Applied AI, LLMs, RAG and machine learning, with experience in AI engineering and computer vision.",
};

export default function Home() {
  return <WukongExperience />;
}
