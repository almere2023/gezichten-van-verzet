import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Story } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function StoryDetail() {
  const [, params] = useRoute<{ id: string }>('/verhaal/:id');
  const id = params?.id;

  const { data: story, isLoading, isError } = useQuery<Story>({
    queryKey: ['/api/stories', id],
  });

  if (isLoading) {
    return (
      <div className="memorial-container py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/">
              <Button variant="ghost" className="pl-0 hover:pl-0">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Terug naar overzicht
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            <Skeleton className="h-12 w-full max-w-lg" />
            <Skeleton className="h-6 w-full max-w-sm" />
            <div className="aspect-w-16 aspect-h-9">
              <Skeleton className="h-full w-full rounded-md" />
            </div>
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !story) {
    return (
      <div className="memorial-container py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/">
              <Button variant="ghost" className="pl-0 hover:pl-0">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Terug naar overzicht
              </Button>
            </Link>
          </div>
          <div className="text-center py-12">
            <h1 className="section-title">Verhaal niet gevonden</h1>
            <p className="mt-4">Het verhaal dat je zoekt is niet beschikbaar.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="memorial-container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="pl-0 hover:pl-0">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Terug naar overzicht
            </Button>
          </Link>
        </div>

        <div className="mb-8">
          <div className="inline-block mb-2 px-2 py-1 bg-[hsl(var(--memorial-orange-500))] text-white text-sm rounded">
            {story.location}
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-3">{story.title}</h1>
          <h2 className="text-xl text-[hsl(var(--memorial-grey-700))]">{story.subtitle}</h2>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="aspect-w-16 aspect-h-9 bg-[hsl(var(--memorial-grey-200))]">
            <img 
              src={story.imageUrl} 
              alt={story.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-serif font-bold mb-4">Het verhaal</h3>
            <div className="prose max-w-none">
              <p>{story.description}</p>
            </div>
            <div className="mt-6 flex items-center text-[hsl(var(--memorial-grey-500))] text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{story.timeframe}</span>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">Luister de podcast</h3>
            <div className="bg-[hsl(var(--memorial-grey-100))] rounded-md p-4 mb-6">
              <iframe 
                src={`https://open.spotify.com/embed/episode/${story.spotifyEmbedId}?utm_source=generator`}
                width="100%" 
                height="152" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                title={`${story.title} podcast`}
                className="rounded-md"
              ></iframe>
              <div className="mt-2 text-sm text-[hsl(var(--memorial-grey-600))]">
                <p>Duur: {story.duration}</p>
              </div>
            </div>
            <div className="bg-[hsl(var(--memorial-grey-100))] rounded-md p-4">
              <h4 className="font-medium mb-2">Locatie</h4>
              <p className="text-sm mb-2">Dit verhaal speelt zich af in {story.location} tijdens de periode {story.timeframe}.</p>
              <Link href="/#kaart">
                <Button variant="outline" size="sm" className="w-full">
                  Bekijk op de kaart
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
