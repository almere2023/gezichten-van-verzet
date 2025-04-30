import { useState } from 'react';
import { motion } from 'framer-motion';
import { Location } from '@shared/schema';
import Netherlands from './Netherlands';

interface InteractiveMapProps {
  locations: Location[];
}

export default function InteractiveMap({ locations }: InteractiveMapProps) {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  const cities = [
    { name: 'Amsterdam', id: 'amsterdam' },
    { name: 'Rotterdam', id: 'rotterdam' },
    { name: 'Utrecht', id: 'utrecht' },
    { name: 'Nijmegen', id: 'nijmegen' },
    { name: 'Eindhoven', id: 'eindhoven' }
  ];

  return (
    <section id="kaart" className="py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="section-title">Interactieve Kaart</h2>
          <p className="section-description">
            Ontdek verhalen door te klikken op locaties waar belangrijke gebeurtenissen plaatsvonden tijdens de bezetting en het verzet in Nederland.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative aspect-w-16 aspect-h-9 md:aspect-h-7 bg-[hsl(var(--memorial-grey-200))]">
            <div className="w-full h-full bg-[hsl(var(--memorial-blue-100))] relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <Netherlands 
                  locations={locations}
                  activeLocation={activeLocation}
                  setActiveLocation={setActiveLocation}
                />
              </div>
              
              {/* Map legend */}
              <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-3 rounded-md shadow-md">
                <div className="text-sm font-medium mb-2 text-[hsl(var(--memorial-blue-900))]">Legenda</div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 rounded-full bg-[hsl(var(--memorial-orange-500))] mr-2"></div>
                  <span className="text-xs text-[hsl(var(--memorial-grey-700))]">Verzetsverhaal</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-[hsl(var(--memorial-blue-500))] mr-2"></div>
                  <span className="text-xs text-[hsl(var(--memorial-grey-700))]">Historische locatie</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-[hsl(var(--memorial-grey-200))]">
            <div className="flex flex-wrap gap-3">
              {cities.map((city) => (
                <motion.button
                  key={city.id}
                  className={`px-3 py-1 text-sm border rounded-full transition-colors duration-200 ${
                    activeLocation === city.id 
                      ? 'bg-[hsl(var(--memorial-blue-900))] text-white' 
                      : 'border-[hsl(var(--memorial-blue-900))] text-[hsl(var(--memorial-blue-900))] hover:bg-[hsl(var(--memorial-blue-900))] hover:text-white'
                  }`}
                  onClick={() => setActiveLocation(city.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {city.name}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
