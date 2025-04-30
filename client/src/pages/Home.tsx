import { useQuery } from "@tanstack/react-query";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import ResistanceStories from "@/components/ResistanceStories";
import QandA from "@/components/QandA";
import VerzetswijkSection from "@/components/VerzetswijkSection";
import { Story } from "@shared/schema";

export default function Home() {
  const { data: stories } = useQuery<Story[]>({ 
    queryKey: ['/api/stories'],
  });

  return (
    <main className="flex-grow">
      <Hero />
      <Introduction />
      <ResistanceStories stories={stories || []} />
      <VerzetswijkSection />
      <QandA />
    </main>
  );
}
