import { useState } from 'react';
import { Music, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Introduction() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section className="py-16 md:py-24 px-4 bg-[#f8f8f8]">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-8">
                <img src="/verzetshelder-banner.png" alt="Gezichten van Verzet" className="w-full rounded-xl shadow-lg" style={{aspectRatio: "16/9"}} />
              </div>
            
              <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-5 text-[#333]">
                De stemmen van verzet en vrijheid
              </h2>
              <div className="w-24 h-1 bg-[#FF6B00] mb-6 rounded-full" />
              <p className="mb-5 text-lg leading-relaxed text-[#555]">
                De podcast 'Gezichten van Verzet' brengt de persoonlijke verhalen van verzetsstrijders tijdens de Tweede Wereldoorlog tot leven. 
                Deze interactieve ervaring geeft je de mogelijkheid om deze verhalen op jouw eigen tempo te ontdekken.
              </p>
              <p className="text-lg leading-relaxed text-[#555]">
                Gebruik de interactieve kaart of verhalentijdlijn om de geschiedenis te verkennen. 
                Bij elk verhaal kun je direct luisteren naar de bijbehorende podcastaflevering.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF6B00]/10 rounded-full -translate-y-1/3 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#FF6B00]/5 rounded-full translate-y-1/3 -translate-x-1/3"></div>
              
              <h3 className="font-['Bebas_Neue'] text-2xl mb-5 flex items-center text-[#333]">
                <Headphones className="mr-2 text-[#FF6B00]" size={24} />
                <span>Luister hier de podcast</span>
              </h3>
              
              <div className="mb-6 rounded-lg overflow-hidden shadow-md">
                {isLoading && (
                  <div className="w-full h-[180px] bg-gray-100 rounded flex items-center justify-center">
                    <div className="text-center p-4">
                      <Music className="w-8 h-8 mx-auto mb-2 text-gray-400 animate-pulse" />
                      <p className="text-gray-500">Spotify Podcast laden...</p>
                    </div>
                  </div>
                )}
                <iframe 
                  src="https://open.spotify.com/embed/show/0RGLvtxwswF1CVQB4INtS3?utm_source=generator" 
                  width="100%" 
                  height="152" 
                  frameBorder="0" 
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                  title="Gezichten van Verzet"
                  className={isLoading ? "hidden" : ""}
                  onLoad={() => setIsLoading(false)}
                ></iframe>
              </div>
              
              <p className="text-sm text-gray-600">
                Beluister alle afleveringen van de Gezichten van Verzet podcast serie. 
                Ontdek de verhalen van Nederlandse verzetshelden uit de Tweede Wereldoorlog.
              </p>
              
              <div className="mt-6 pt-5 border-t border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <span className="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
                  <span className="text-xs font-medium text-gray-500">Live op Spotify</span>
                </div>
                <a 
                  href="https://open.spotify.com/show/0RGLvtxwswF1CVQB4INtS3" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#FF6B00] hover:text-[#FF8A3D] text-sm font-medium flex items-center gap-1 transition-colors"
                >
                  <span>Open in Spotify</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
