import { useQuery } from "@tanstack/react-query";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import ResistanceStories from "@/components/ResistanceStories";
import MemorialWall from "@/components/MemorialWall";
import AboutSection from "@/components/AboutSection";
import QandA from "@/components/QandA";
import VerzetswijkSection from "@/components/VerzetswijkSection";
import { Story, Memorial } from "@shared/schema";

export default function Home() {
  const { data: stories } = useQuery<Story[]>({ 
    queryKey: ['/api/stories'],
  });



  const { data: memorials } = useQuery<Memorial[]>({ 
    queryKey: ['/api/memorials'],
  });

  return (
    <main className="flex-grow">
      <Hero />
      <Introduction />
      <ResistanceStories stories={stories || []} />
      <VerzetswijkSection />
      <MemorialWall memorials={memorials || []} />
      <AboutSection />
      <QandA />
    </main>
  );
}
