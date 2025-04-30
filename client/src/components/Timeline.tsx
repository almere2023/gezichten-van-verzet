import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { TimelineEvent } from '@shared/schema';
import { Calendar, ExternalLink } from 'lucide-react';

interface TimelineProps {
  events: TimelineEvent[];
}

// Define types for resistance heroes timeline
interface Hero {
  id: string;
  name: string;
  photo: string;
  color: string;
  birthDate: string;
  birthYear: string;
  deathDate: string;
  deathYear: string;
  role: string;
}

interface HeroTimelineEvent {
  id: number;
  date: string;
  year: string;
  title: string;
  description: string;
  position: string;
  heroIds: string[];
}

export default function Timeline({ events }: TimelineProps) {
  const [activeHero, setActiveHero] = useState<string | null>(null);
  const [activeEvent, setActiveEvent] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  
  // Define the resistance heroes
  const heroes: Hero[] = [
    { 
      id: 'helena', 
      name: 'Helena Kuipers-Rietberg', 
      photo: 'https://images.unsplash.com/photo-1551845889-a19ca8932169?auto=format&fit=crop&q=80&w=300',
      color: 'hsl(var(--memorial-orange-500))',
      birthYear: '1893',
      birthDate: '26 mei 1893',
      deathYear: '1944',
      deathDate: 'december 1944',
      role: 'Oprichtster LO'
    },
    { 
      id: 'reinder', 
      name: 'Reinder de Lange', 
      photo: 'https://images.unsplash.com/photo-1562895978-63222af2d7dd?auto=format&fit=crop&q=80&w=300',
      color: 'hsl(215, 70%, 40%)',
      birthYear: '1896',
      birthDate: '22 februari 1896',
      deathYear: '1943',
      deathDate: '12 april 1943',
      role: 'Verzetsleider Nederlands-Indië'
    },
    { 
      id: 'frans', 
      name: 'Frans Duwaer', 
      photo: 'https://images.unsplash.com/photo-1575994927432-249edb65cc87?auto=format&fit=crop&q=80&w=300',
      color: 'hsl(var(--memorial-blue-500))',
      birthYear: '1911',
      birthDate: '1 januari 1911',
      deathYear: '1944',
      deathDate: '10 juni 1944',
      role: 'Vervalser persoonsbewijzen'
    },
    { 
      id: 'samuel', 
      name: 'Samuel Esmeijer', 
      photo: 'https://images.unsplash.com/photo-1605627079912-97c3810a11a4?auto=format&fit=crop&q=80&w=300',
      color: 'hsl(130, 50%, 40%)',
      birthYear: '1920',
      birthDate: '20 december 1920',
      deathYear: '1944',
      deathDate: '30 november 1944',
      role: 'Bevrijder gevangenen'
    }
  ];

  // Podcasts series timeline events
  const podcastTimelineEvents: HeroTimelineEvent[] = [
    {
      id: 1,
      year: '1893',
      date: '26 mei 1893',
      title: 'Geboorte van Helena Kuipers-Rietberg',
      description: 'Helena Kuipers-Rietberg, later bekend als "Tante Riek", wordt geboren in Winterswijk.',
      position: 'left',
      heroIds: ['helena']
    },
    {
      id: 2,
      year: '1896',
      date: '22 februari 1896',
      title: 'Geboorte van Reinder de Lange',
      description: 'Reinder Gebbienus de Lange wordt geboren in Sleen, Drenthe.',
      position: 'right',
      heroIds: ['reinder']
    },
    {
      id: 3,
      year: '1911',
      date: '1 januari 1911',
      title: 'Geboorte van Frans Duwaer',
      description: 'Frans Duwaer wordt geboren in Amsterdam. Hij zou later een cruciale rol spelen bij het vervalsen van persoonsbewijzen.',
      position: 'left',
      heroIds: ['frans']
    },
    {
      id: 4,
      year: '1920',
      date: '20 december 1920',
      title: 'Geboorte van Samuel Esmeijer',
      description: 'Samuel Esmeijer wordt geboren in Driebergen. Hij zou uitgroeien tot een moedige verzetsstrijder.',
      position: 'right',
      heroIds: ['samuel']
    },
    {
      id: 5,
      year: '1937',
      date: '1937-1940',
      title: 'De Lange keert terug naar Nederlands-Indië',
      description: 'Reinder de Lange gaat werken voor Staatsspoorwegen en begint verzetscontacten te leggen.',
      position: 'left',
      heroIds: ['reinder']
    },
    {
      id: 6,
      year: '1939',
      date: '1939-1941',
      title: 'Frans Duwaer drukt illustratief werk',
      description: 'Frans Duwaer drukt onder andere de vredesduif van Hajo Rose. Dit was het begin van zijn drukkerscarrière.',
      position: 'right',
      heroIds: ['frans']
    },
    {
      id: 7,
      year: '1941',
      date: '1941-1942',
      title: 'Start vervalsingen door Duwaer',
      description: 'Frans Duwaer begint met het drukken van vervalste persoonsbewijzen voor de Persoonsbewijzencentrale (PBC).',
      position: 'left',
      heroIds: ['frans']
    },
    {
      id: 8,
      year: '1942',
      date: 'maart 1942',
      title: 'Japanse bezetting Nederlands-Indië',
      description: 'Bij de Japanse bezetting van Nederlands-Indië richt De Lange een verzetsgroep op in Bandoeng.',
      position: 'right',
      heroIds: ['reinder']
    },
    {
      id: 9,
      year: '1942',
      date: 'winter 1942',
      title: 'Oprichting Landelijke Organisatie (LO)',
      description: 'Helena Kuipers-Rietberg en dominee Slomp richten de Landelijke Organisatie voor Hulp aan Onderduikers (LO) op.',
      position: 'left',
      heroIds: ['helena']
    },
    {
      id: 10,
      year: '1942',
      date: 'zomer 1942',
      title: 'Esmeijer sluit zich aan bij verzet',
      description: 'Samuel Esmeijer weigert SS-training, wordt ontslagen, en sluit zich aan bij het verzet via de Trouw-groep.',
      position: 'right',
      heroIds: ['samuel']
    },
    {
      id: 11,
      year: '1942',
      date: 'aug-sept 1942',
      title: 'Arrestatie De Lange',
      description: 'Reinder de Lange wordt gearresteerd in Bandoeng na verraad binnen zijn verzetsnetwerk.',
      position: 'left',
      heroIds: ['reinder']
    },
    {
      id: 12,
      year: '1943',
      date: '27 maart 1943',
      title: 'Aanslag Bevolkingsregister Amsterdam',
      description: 'De Persoonsbewijzencentrale (PBC), mede ondersteund door het werk van Frans Duwaer, pleegt een aanslag op het Bevolkingsregister Amsterdam.',
      position: 'right',
      heroIds: ['frans']
    },
    {
      id: 13,
      year: '1943',
      date: '10 april 1943',
      title: 'De Lange voor krijgsraad',
      description: 'Reinder de Lange verschijnt voor de krijgsraad in Batavia en krijgt twee dagen uitstel voor een gratieverzoek.',
      position: 'left',
      heroIds: ['reinder']
    },
    {
      id: 14,
      year: '1943',
      date: '12 april 1943',
      title: 'Executie van De Lange',
      description: 'Reinder de Lange, Douglas en Van der Vorst worden geëxecuteerd in Batavia-Antjol.',
      position: 'right',
      heroIds: ['reinder']
    },
    {
      id: 15,
      year: '1944',
      date: 'voorjaar 1944',
      title: 'Duwaer drukt valse papieren',
      description: 'Frans Duwaer drukt op grote schaal valse papieren, bonkaarten en stamkaarten voor de LO en PBC.',
      position: 'left',
      heroIds: ['frans']
    },
    {
      id: 16,
      year: '1944',
      date: '6 juni 1944',
      title: 'Esmeijer bevrijdt gevangenen',
      description: 'Samuel Esmeijer bevrijdt 17 gevangenen uit het Huis van Bewaring in Rotterdam in een gedurfde actie.',
      position: 'right',
      heroIds: ['samuel']
    },
    {
      id: 17,
      year: '1944',
      date: '8 juni 1944',
      title: 'Arrestatie Frans Duwaer',
      description: 'Frans Duwaer wordt gearresteerd in Amsterdam bij een persoonsbewijzencontrole.',
      position: 'left',
      heroIds: ['frans']
    },
    {
      id: 18,
      year: '1944',
      date: '10 juni 1944',
      title: 'Executie van Frans Duwaer',
      description: 'Frans Duwaer wordt geëxecuteerd in de duinen bij Overveen.',
      position: 'right',
      heroIds: ['frans']
    },
    {
      id: 19,
      year: '1944',
      date: '18 augustus 1944',
      title: 'Arrestatie van Helena Kuipers-Rietberg',
      description: 'Helena Kuipers-Rietberg en haar man worden gearresteerd in Bennekom.',
      position: 'left',
      heroIds: ['helena']
    },
    {
      id: 20,
      year: '1944',
      date: '5 september 1944',
      title: 'Deportatie naar Ravensbrück',
      description: 'Op Dolle Dinsdag wordt Helena Kuipers-Rietberg gedeporteerd naar concentratiekamp Ravensbrück.',
      position: 'right',
      heroIds: ['helena']
    },
    {
      id: 21,
      year: '1944',
      date: 'december 1944',
      title: 'Overlijden Helena Kuipers-Rietberg',
      description: 'Helena Kuipers-Rietberg overlijdt aan tyfus in kamp Ravensbrück.',
      position: 'left',
      heroIds: ['helena']
    },
    {
      id: 22,
      year: '1944',
      date: '30 november 1944',
      title: 'Samuel Esmeijer sneuvelt',
      description: 'Samuel Esmeijer sneuvelt bij een verzetsactie bij de Willem III-kazerne in Apeldoorn.',
      position: 'right',
      heroIds: ['samuel']
    },
    {
      id: 23,
      year: '1945',
      date: 'voorjaar 1945',
      title: 'Herbegravingen op Erevelden',
      description: 'De vier verzetshelden worden herbegraven op Erevelden en Erebegraafplaatsen in Bloemendaal, Ancol en Driebergen.',
      position: 'left',
      heroIds: ['helena', 'reinder', 'frans', 'samuel']
    }
  ];

  // Default timeline events
  const defaultTimelineEvents = [
    {
      id: 1,
      year: '40',
      date: 'Mei 1940',
      title: 'Begin van de bezetting',
      description: 'Na de capitulatie van Nederland begint de Duitse bezetting. De eerste vormen van verzet ontstaan als reactie.',
      position: 'left'
    },
    {
      id: 2,
      year: '41',
      date: 'Februari 1941',
      title: 'Februaristaking',
      description: 'De eerste grote verzetsdaad: Amsterdammers staken massaal tegen de Jodenvervolging, een unieke gebeurtenis in bezet Europa.',
      position: 'right'
    },
    {
      id: 3,
      year: '43',
      date: 'April 1943',
      title: 'Aanslag op het bevolkingsregister',
      description: 'Verzetsstrijders plegen een aanslag op het Amsterdamse bevolkingsregister om deportaties te bemoeilijken.',
      position: 'left'
    },
    {
      id: 4,
      year: '44',
      date: 'September 1944',
      title: 'Operatie Market Garden',
      description: 'Het verzet speelt een cruciale rol bij de geallieerde operatie, door inlichtingen te verzamelen en piloten te helpen.',
      position: 'right'
    },
    {
      id: 5,
      year: '45',
      date: 'Mei 1945',
      title: 'Bevrijding',
      description: 'Na vijf jaar bezetting wordt Nederland bevrijd. Het verzet speelt een belangrijke rol in de overgang naar vrede.',
      position: 'left'
    }
  ];

  // Use either the provided events, podcast events, or default events
  const timelineEvents = events.length > 0 
    ? events 
    : podcastTimelineEvents;

  // Filter events based on selected hero
  const filteredEvents = activeHero 
    ? timelineEvents.filter((event: any) => 
        event.heroIds && event.heroIds.includes(activeHero)
      ) 
    : timelineEvents;

  // Function to scroll to an event
  const scrollToEvent = (eventId: number | null) => {
    if (eventId === null || !timelineRef.current) return;
    
    const eventElement = document.getElementById(`event-${eventId}`);
    if (eventElement) {
      timelineRef.current.scrollTo({
        top: eventElement.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  // Function to navigate to specific positions in the timeline
  const navigateTo = (position: 'start' | 'middle' | 'end') => {
    if (!timelineRef.current || filteredEvents.length === 0) return;
    
    if (position === 'start') {
      timelineRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } 
    else if (position === 'middle') {
      const midPoint = Math.floor(filteredEvents.length / 2);
      const midEventId = filteredEvents[midPoint].id;
      scrollToEvent(midEventId);
    } 
    else if (position === 'end') {
      const lastEventId = filteredEvents[filteredEvents.length - 1].id;
      scrollToEvent(lastEventId);
    }
  };

  // Function to handle hero selection
  const handleHeroSelect = (heroId: string) => {
    setActiveHero(activeHero === heroId ? null : heroId);
    setActiveEvent(null); // Reset active event when changing heroes
  };

  // Function to get hero data by ID
  const getHeroById = (heroId: string): Hero | undefined => {
    return heroes.find(hero => hero.id === heroId);
  };

  // Function to get color for timeline event
  const getEventColor = (event: any): string => {
    if (!event.heroIds || event.heroIds.length === 0) {
      return 'hsl(var(--memorial-blue-900))';
    }
    
    // If it's a single hero and that hero is active, use hero color
    if (event.heroIds.length === 1 && activeHero === event.heroIds[0]) {
      const hero = getHeroById(event.heroIds[0]);
      return hero?.color || 'hsl(var(--memorial-orange-500))';
    }
    
    // For multiple heroes or non-active heroes
    return event.heroIds.length === 1 
      ? getHeroById(event.heroIds[0])?.color || 'hsl(var(--memorial-blue-900))'
      : 'hsl(var(--memorial-blue-900))';
  };

  // Hero selection component
  const HeroSelector = () => (
    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <div className="mx-auto">
        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {heroes.map((hero) => (
            <motion.div
              key={hero.id}
              className={`relative cursor-pointer transition-all duration-300 rounded-full overflow-hidden border-4 hero-card ${
                activeHero === hero.id 
                  ? 'shadow-xl scale-110 z-10' 
                  : 'border-white shadow-md hover:scale-105'
              }`}
              style={{ borderColor: activeHero === hero.id ? hero.color : 'white' }}
              onClick={() => handleHeroSelect(hero.id)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-20 h-20 md:w-24 md:h-24 relative">
                <img 
                  src={hero.photo} 
                  alt={hero.name} 
                  className="w-full h-full object-cover grayscale hero-image" 
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-1.5 ${
                  activeHero === hero.id ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}>
                  <div className="text-white text-[10px] leading-tight text-center font-medium">
                    <div>{hero.birthYear}-{hero.deathYear}</div>
                  </div>
                </div>
              </div>
              {activeHero === hero.id && (
                <motion.div 
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 rotate-45 z-20"
                  style={{ backgroundColor: hero.color }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center">
          {activeHero ? (
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeHero}
                className="text-center px-4 py-2 rounded-lg shadow-md"
                style={{ backgroundColor: getHeroById(activeHero)?.color || 'white' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white font-medium text-lg">{getHeroById(activeHero)?.name}</h3>
                <p className="text-white/90 text-sm">{getHeroById(activeHero)?.role}</p>
                <p className="text-white/80 text-xs mt-1">
                  {getHeroById(activeHero)?.birthDate} - {getHeroById(activeHero)?.deathDate}
                </p>
              </motion.div>
            </AnimatePresence>
          ) : (
            <p className="text-[hsl(var(--memorial-grey-600))] text-sm mt-1">
              Klik op een portret om hun verhaal te ontdekken
            </p>
          )}
        </div>
      </div>
    </div>
  );

  // Timeline event component
  const TimelineEventCard = ({ event, index, position }: { event: any, index: number, position: string }) => {
    const isLeft = position === 'left';
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const showOnLeft = isLeft || isMobile;
    
    return (
      <motion.div 
        id={`event-${event.id}`}
        className={`flex flex-col md:flex-row items-center mb-12 last:mb-0 ${
          activeEvent === event.id ? 'scale-105 z-20' : ''
        }`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        onClick={() => setActiveEvent(activeEvent === event.id ? null : event.id)}
      >
        {showOnLeft ? (
          <>
            <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
              <motion.div 
                className={`bg-white p-5 rounded-lg shadow-md inline-block transition-all duration-300 border-l-4 paper-texture ${
                  activeEvent === event.id ? 'shadow-xl -translate-y-1' : 'hover:shadow-lg hover:-translate-y-1'
                }`}
                style={{ borderLeftColor: getEventColor(event) }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <TimelineCardContent event={event} />
              </motion.div>
            </div>
            <TimelineYearMarker event={event} />
            <div className="md:w-1/2 md:pl-8 hidden md:block"></div>
          </>
        ) : (
          <>
            <div className="md:w-1/2 md:pr-8 hidden md:block"></div>
            <TimelineYearMarker event={event} />
            <div className="md:w-1/2 md:pl-8 mb-4 md:mb-0">
              <motion.div 
                className={`bg-white p-5 rounded-lg shadow-md inline-block transition-all duration-300 border-l-4 paper-texture ${
                  activeEvent === event.id ? 'shadow-xl -translate-y-1' : 'hover:shadow-lg hover:-translate-y-1'
                }`}
                style={{ borderLeftColor: getEventColor(event) }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <TimelineCardContent event={event} />
              </motion.div>
            </div>
          </>
        )}
      </motion.div>
    );
  };

  // Timeline year marker component
  const TimelineYearMarker = ({ event }: { event: any }) => (
    <motion.div 
      className={`w-12 h-12 rounded-full flex items-center justify-center z-10 flex-shrink-0 shadow-lg border-4 border-white transition-all duration-300 ${
        activeEvent === event.id ? 'scale-110' : ''
      }`}
      style={{ backgroundColor: getEventColor(event) }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <span className="text-white font-bold">{event.year}</span>
    </motion.div>
  );

  // Timeline card content component
  const TimelineCardContent = ({ event }: { event: any }) => (
    <>
      <div className="flex flex-wrap items-center gap-1 mb-2">
        <span className="text-sm font-medium flex items-center gap-1.5 bg-[hsla(var(--memorial-blue-100),0.6)] px-2 py-0.5 rounded text-[hsl(var(--memorial-blue-900))]">
          <Calendar className="w-3 h-3" />
          {event.date}
        </span>
        
        {event.heroIds && event.heroIds.length > 0 && (
          <div className="flex -space-x-2 ml-1">
            {event.heroIds.map((heroId: string) => {
              const hero = getHeroById(heroId);
              return hero ? (
                <div 
                  key={heroId}
                  className="w-6 h-6 rounded-full border-2 border-white overflow-hidden"
                  style={{ borderColor: activeHero === heroId ? hero.color : 'white' }}
                  title={hero.name}
                >
                  <img 
                    src={hero.photo} 
                    alt={hero.name} 
                    className="w-full h-full object-cover grayscale" 
                  />
                </div>
              ) : null;
            })}
          </div>
        )}
      </div>
      
      <h3 className="font-serif text-lg font-bold mt-1 mb-2 text-[hsl(var(--memorial-blue-900))]">
        {event.title}
      </h3>
      <p className="text-sm text-[hsl(var(--memorial-grey-700))]">
        {event.description}
      </p>
    </>
  );

  // No events message component
  const NoEventsMessage = () => (
    <div className="text-center py-8">
      <motion.div 
        className="bg-white p-6 rounded-lg shadow-md inline-block max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h3 className="font-serif text-lg font-bold mb-3 text-[hsl(var(--memorial-blue-900))]">
          Geen gebeurtenissen gevonden
        </h3>
        <p className="text-[hsl(var(--memorial-grey-700))] mb-4">
          Selecteer een andere verzetsstrijder of reset de filters om gebeurtenissen te bekijken.
        </p>
        <button
          className="bg-[hsl(var(--memorial-blue-700))] hover:bg-[hsl(var(--memorial-blue-800))] text-white px-4 py-2 rounded-md text-sm transition-colors duration-200"
          onClick={() => setActiveHero(null)}
        >
          Toon alle gebeurtenissen
        </button>
      </motion.div>
    </div>
  );

  // Timeline navigation component
  const TimelineNavigation = () => (
    <motion.div 
      className="mt-8 flex justify-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <div className="inline-flex bg-white shadow-md rounded-full p-1.5">
        <button 
          className="px-3 py-1.5 text-sm rounded-full font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-[hsl(var(--memorial-grey-50))]"
          onClick={() => navigateTo('start')}
        >
          <span className="w-3 h-3 rounded-full bg-[hsl(var(--memorial-orange-500))]"></span>
          Begin
        </button>
        
        {filteredEvents.length > 6 && (
          <>
            <span className="mx-1 text-[hsl(var(--memorial-grey-400))]">•</span>
            <button 
              className="px-3 py-1.5 text-sm rounded-full font-medium transition-all duration-200 hover:bg-[hsl(var(--memorial-grey-50))]"
              onClick={() => navigateTo('middle')}
            >
              Midden
            </button>
          </>
        )}
        
        <span className="mx-1 text-[hsl(var(--memorial-grey-400))]">•</span>
        <button 
          className="px-3 py-1.5 text-sm rounded-full font-medium transition-all duration-200 flex items-center gap-1.5 hover:bg-[hsl(var(--memorial-grey-50))]"
          onClick={() => navigateTo('end')}
        >
          Einde
          <span className="w-3 h-3 rounded-full bg-[hsl(var(--memorial-blue-900))]"></span>
        </button>
      </div>
    </motion.div>
  );

  return (
    <section id="tijdlijn" className="py-12 md:py-16 px-4 bg-[hsla(var(--memorial-blue-100),0.5)]">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="section-title">Tijdlijn van Verzet</h2>
          <p className="section-description mb-6">
            Ontdek het verhaal van vier bijzondere verzetshelden uit de podcastserie "Gezichten van Verzet" – 
            Helena Kuipers-Rietberg, Reinder de Lange, Frans Duwaer en Samuel Esmeijer.
          </p>

          {/* Hero selection */}
          <HeroSelector />
        </div>

        {/* Timeline container */}
        <div className="relative max-w-5xl mx-auto" ref={timelineRef}>
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1.5 bg-gradient-to-b from-[hsla(var(--memorial-blue-300),0.5)] via-[hsl(var(--memorial-blue-300))] to-[hsla(var(--memorial-blue-300),0.5)] rounded-full"></div>
          
          {/* Timeline events */}
          <div className="relative z-10 max-h-[800px] overflow-y-auto px-4 pb-8 timeline-scrollbar" style={{ scrollBehavior: 'smooth' }}>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event, index) => (
                <TimelineEventCard 
                  key={event.id} 
                  event={event} 
                  index={index} 
                  position={event.position} 
                />
              ))
            ) : (
              <NoEventsMessage />
            )}
          </div>
          
          {/* Timeline navigation */}
          {filteredEvents.length > 4 && <TimelineNavigation />}
        </div>
        
        {/* Footer */}
        <div className="text-center mt-12">
          <a 
            href="https://www.4en5mei.nl/oorlogsmonumenten/zoeken/monument/1823/nationaal-monument-op-de-waalsdorpervlakte"
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[hsl(var(--memorial-blue-900))] hover:bg-[hsl(var(--memorial-blue-800))] text-white px-6 py-3 rounded-md font-medium transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            <span>Bekijk Nederlandse oorlogsmonumenten</span>
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
}
