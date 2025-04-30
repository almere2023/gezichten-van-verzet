import { useState } from 'react';
import { Music } from 'lucide-react';

export default function Introduction() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section className="py-12 md:py-16 px-4 bg-[hsl(var(--memorial-grey-100))]">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-[hsl(var(--memorial-blue-900))]">
              De stemmen van verzet en vrijheid
            </h2>
            <p className="mb-4 text-[hsl(var(--memorial-grey-800))]">
              De podcast 'Gezichten van Verzet' brengt de persoonlijke verhalen van verzetsstrijders tijdens de Tweede Wereldoorlog tot leven. 
              Deze interactieve ervaring geeft je de mogelijkheid om deze verhalen op jouw eigen tempo te ontdekken.
            </p>
            <p className="text-[hsl(var(--memorial-grey-800))]">
              Gebruik de interactieve kaart of verhalentijdlijn om de geschiedenis te verkennen. 
              Bij elk verhaal kun je direct luisteren naar de bijbehorende podcastaflevering.
            </p>
          </div>
          <div className="md:w-1/2 bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4">
              {isLoading && (
                <div className="w-full h-[180px] bg-[hsl(var(--memorial-grey-200))] rounded flex items-center justify-center">
                  <div className="text-center p-4">
                    <Music className="w-8 h-8 mx-auto mb-2 text-[hsl(var(--memorial-grey-500))]" />
                    <p className="text-[hsl(var(--memorial-grey-700))]">Spotify Podcast laden...</p>
                  </div>
                </div>
              )}
              <iframe 
                src="https://open.spotify.com/embed/episode/1ezdL2LcfszVeIyHFB1MWZ?utm_source=generator" 
                width="100%" 
                height="180" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                title="Introductie: Gezichten van Verzet"
                className={isLoading ? "hidden" : ""}
                onLoad={() => setIsLoading(false)}
              ></iframe>
            </div>
            <h3 className="font-serif text-xl font-bold mb-2">Introductie: Gezichten van Verzet</h3>
            <p className="text-sm text-[hsl(var(--memorial-grey-600))] mb-4">
              Een introductie tot de podcast en de verhalen die we gaan ontdekken. 
              Beluister deze aflevering om meer te weten te komen over het project.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-xs text-[hsl(var(--memorial-grey-500))]">25 min</span>
              <button className="text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))] flex items-center text-sm font-medium">
                <span>Meer informatie</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-4 h-4 ml-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
