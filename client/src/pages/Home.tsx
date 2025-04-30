import { useQuery } from "@tanstack/react-query";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import ResistanceStories from "@/components/ResistanceStories";
import Timeline from "@/components/Timeline";
import MemorialWall from "@/components/MemorialWall";
import AboutSection from "@/components/AboutSection";
import { Story, TimelineEvent, Memorial } from "@shared/schema";

export default function Home() {
  const { data: stories } = useQuery<Story[]>({ 
    queryKey: ['/api/stories'],
  });

  const { data: timelineEvents } = useQuery<TimelineEvent[]>({ 
    queryKey: ['/api/timeline-events'],
  });

  const { data: memorials } = useQuery<Memorial[]>({ 
    queryKey: ['/api/memorials'],
  });

  return (
    <main className="flex-grow pt-20"> {/* Added padding for fixed header */}
      <Hero />
      <Introduction />
      <ResistanceStories stories={stories || []} />
      <Timeline events={timelineEvents || []} />
      <MemorialWall memorials={memorials || []} />
      <AboutSection />
    </main>
  );
}
