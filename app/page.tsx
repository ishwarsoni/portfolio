import { Metadata } from "next";
import WukongExperience from "@/components/wukong/WukongExperience";

export const metadata: Metadata = {
  title: "Ishwar Soni — AI Engineer Intern | Portfolio",
  description:
    "B.Tech Computer Science student specialising in retrieval-augmented generation, large language model applications, and computer vision. Currently interning at Cosmos Consultant, building AI features for a production product.",
};

export default function Home() {
  return <WukongExperience />;
}
