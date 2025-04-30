import { useQuery } from "@tanstack/react-query";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import InteractiveMap from "@/components/InteractiveMap";
import ResistanceStories from "@/components/ResistanceStories";
import Timeline from "@/components/Timeline";
import MemorialWall from "@/components/MemorialWall";
import CommemorationSection from "@/components/CommemorationSection";
import AboutSection from "@/components/AboutSection";
import { Story, Location, TimelineEvent, Memorial } from "@shared/schema";

export default function Home() {
  const { data: stories } = useQuery<Story[]>({ 
    queryKey: ['/api/stories'],
  });

  const { data: locations } = useQuery<Location[]>({ 
    queryKey: ['/api/locations'],
  });

  const { data: timelineEvents } = useQuery<TimelineEvent[]>({ 
    queryKey: ['/api/timeline-events'],
  });

  const { data: memorials } = useQuery<Memorial[]>({ 
    queryKey: ['/api/memorials'],
  });

  return (
    <main className="flex-grow">
      <Hero />
      <Introduction />
      <InteractiveMap locations={locations || []} />
      <ResistanceStories stories={stories || []} />
      <Timeline events={timelineEvents || []} />
      <MemorialWall memorials={memorials || []} />
      <CommemorationSection />
      <AboutSection />
    </main>
  );
}
