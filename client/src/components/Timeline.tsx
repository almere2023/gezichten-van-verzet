import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { TimelineEvent } from '@shared/schema';
import { Calendar, ExternalLink } from 'lucide-react';

// Import hero photos
import helenaPhoto from '@assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderPhoto from '@assets/Reinder de Lange(c)OGS.jpg';
import fransPhoto from '@assets/Frans_Duwaer(c)OGS.png';
import samuelPhoto from '@assets/Samuel_Esmeijer(c)OGS.jpg';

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
      photo: helenaPhoto,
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
      photo: reinderPhoto,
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
      photo: fransPhoto,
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
      photo: samuelPhoto,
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
    },
    {
      id: 24,
      year: '1945',
      date: '15 augustus 1945',
      title: 'Einde oorlog in Azië',
      description: 'Einde oorlog in Azië na Japanse overgave - nasleep verzet De Lange.',
      position: 'right',
      heroIds: ['reinder']
    },
    {
      id: 25,
      year: '1946',
      date: '1946-1948',
      title: 'Eerbewijzen en naamswijzigingen',
      description: 'Eerbewijzen en verzoeken tot naamswijziging van straten, oprichting Duwaerprijs.',
      position: 'left',
      heroIds: ['frans']
    },
    {
      id: 26,
      year: '1950',
      date: '1950',
      title: 'Militaire Willems-Orde',
      description: 'De Lange postuum onderscheiden met Militaire Willems-Orde.',
      position: 'right',
      heroIds: ['reinder']
    },
    {
      id: 27,
      year: '1984',
      date: '1984',
      title: 'Vernoeming Politieacademie Apeldoorn',
      description: 'Politieacademie Apeldoorn vernoemd naar Samuel Esmeijer.',
      position: 'left',
      heroIds: ['samuel']
    },
    {
      id: 28,
      year: '1990',
      date: 'Jaren 90 - heden',
      title: 'Straatnamen als eerbetoon',
      description: 'Straatnamen in Almere, Middelburg, Amsterdam en Leidschendam vernoemd naar de verzetshelden.',
      position: 'right',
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
          <motion.div
            key="all"
            className={`relative cursor-pointer transition-all duration-300 rounded-full overflow-hidden border-4 hero-card ${
              activeHero === null 
                ? 'shadow-xl scale-110 z-10' 
                : 'border-white shadow-md hover:scale-105'
            }`}
            style={{ borderColor: activeHero === null ? 'hsl(var(--memorial-blue-900))' : 'white' }}
            onClick={() => setActiveHero(null)}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-20 h-20 md:w-24 md:h-24 relative bg-[hsl(var(--memorial-blue-900))] flex items-center justify-center">
              <span className="text-white font-bold text-lg">ALLE</span>
              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-1.5 ${
                activeHero === null ? 'opacity-100' : 'opacity-80 hover:opacity-100'
              }`}>
                <div className="text-white text-[10px] leading-tight text-center font-medium">
                  <div>1940-1945</div>
                </div>
              </div>
            </div>
            {activeHero === null && (
              <motion.div 
                className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 rotate-45 z-20"
                style={{ backgroundColor: 'hsl(var(--memorial-blue-900))' }}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.div>
          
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
            <motion.div 
              className="text-center px-4 py-2 rounded-lg shadow-md bg-[hsl(var(--memorial-blue-900))]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-white font-medium text-lg">Alle Verzetshelden</h3>
              <p className="text-white/90 text-sm">Bekijk de complete tijdlijn</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section id="tijdlijn" className="py-16 px-4 bg-[hsl(var(--memorial-grey-50))]">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-6">Tijdlijn van Verzet</h2>
        <p className="text-center text-[hsl(var(--memorial-blue-800))] max-w-2xl mx-auto mb-8">
          Volg de belangrijke momenten in de levens van vier verzetshelden. Selecteer een persoon om hun individuele tijdlijn te bekijken, of bekijk de complete chronologie.
        </p>
        
        <HeroSelector />
        
        <div className="flex justify-center my-8">
          <div className="flex gap-2">
            <button 
              onClick={() => navigateTo('start')}
              className="py-1 px-2 rounded text-sm bg-[hsl(var(--memorial-blue-900))] text-white hover:bg-[hsl(var(--memorial-blue-700))] transition-colors"
            >
              Begin
            </button>
            <button 
              onClick={() => navigateTo('middle')}
              className="py-1 px-2 rounded text-sm bg-[hsl(var(--memorial-blue-900))] text-white hover:bg-[hsl(var(--memorial-blue-700))] transition-colors"
            >
              Midden
            </button>
            <button 
              onClick={() => navigateTo('end')}
              className="py-1 px-2 rounded text-sm bg-[hsl(var(--memorial-blue-900))] text-white hover:bg-[hsl(var(--memorial-blue-700))] transition-colors"
            >
              Einde
            </button>
          </div>
        </div>
        
        <div 
          ref={timelineRef}
          className="relative max-h-[600px] overflow-y-auto pr-2 timeline-container"
        >
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-[hsl(var(--memorial-blue-900))] transform -translate-x-1/2"></div>
          
          <div className="relative">
            {filteredEvents.map((event: any, index) => {
              const isLeft = event.position === 'left';
              const eventColor = getEventColor(event);
              
              return (
                <motion.div 
                  key={event.id}
                  id={`event-${event.id}`}
                  className={`mb-8 flex justify-${isLeft ? 'start' : 'end'} relative timeline-item`}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  {!isLeft && <div className="w-1/2"></div>}
                  
                  <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full z-10`} style={{ backgroundColor: eventColor }}></div>
                  
                  <div 
                    className={`w-5/12 p-4 rounded-lg shadow-md ${
                      activeEvent === event.id 
                        ? 'ring-2 ring-offset-2 timeline-item-active' 
                        : 'hover:shadow-lg'
                    }`}
                    style={{ 
                      backgroundColor: activeEvent === event.id 
                        ? eventColor 
                        : 'white',
                      borderLeft: `4px solid ${eventColor}`
                    }}
                    onClick={() => setActiveEvent(activeEvent === event.id ? null : event.id)}
                  >
                    <div className="flex items-center mb-2">
                      <div 
                        className="rounded-full w-8 h-8 flex items-center justify-center mr-2 text-sm font-medium"
                        style={{ backgroundColor: eventColor, color: 'white' }}
                      >
                        {event.year}
                      </div>
                      <div className="flex-1">
                        <h3 
                          className={`font-medium text-base ${
                            activeEvent === event.id ? 'text-white' : 'text-[hsl(var(--memorial-blue-900))]'
                          }`}
                        >
                          {event.title}
                        </h3>
                        <div className={`text-xs flex items-center ${
                          activeEvent === event.id ? 'text-white/80' : 'text-[hsl(var(--memorial-blue-600))]'
                        }`}>
                          <Calendar className="w-3 h-3 mr-1" />
                          {event.date}
                        </div>
                      </div>
                    </div>
                    
                    <p className={`text-sm ${
                      activeEvent === event.id ? 'text-white' : 'text-[hsl(var(--memorial-blue-700))]'
                    }`}>
                      {event.description}
                    </p>
                    
                    {event.heroIds && event.heroIds.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {event.heroIds.map((heroId: string) => {
                          const hero = getHeroById(heroId);
                          if (!hero) return null;
                          return (
                            <div 
                              key={heroId}
                              className="inline-flex items-center rounded-full px-2 py-1 text-xs"
                              style={{ 
                                backgroundColor: activeEvent === event.id ? 'rgba(255,255,255,0.2)' : hero.color,
                                color: activeEvent === event.id ? 'white' : 'white'
                              }}
                            >
                              {hero.name.split(' ')[0]}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    
                    {event.spotifyLink && (
                      <a 
                        href={event.spotifyLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`mt-2 inline-flex items-center text-xs font-medium ${
                          activeEvent === event.id ? 'text-white hover:text-white/90' : 'text-[hsl(var(--memorial-orange-500))] hover:text-[hsl(var(--memorial-orange-600))]'
                        }`}
                      >
                        Luister de podcast <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}