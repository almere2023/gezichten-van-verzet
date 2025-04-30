import { Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Introduction() {

  return (
    <section className="py-16 md:py-24 px-4 bg-[#121212] relative overflow-hidden text-[#e0d9c5]">
      {/* Film grain and paper texture overlays */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
      
      {/* Film scratches effect */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>
      
      {/* Ambient light effects */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#9b3a00] opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#3a3a3a] opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Propaganda/Poster-style header */}
              <div className="mb-8 relative">
                <h2 className="propaganda-headline propaganda-headline--black mb-3">
                  LUISTER NAAR
                </h2>
                <h2 className="propaganda-headline propaganda-headline--large propaganda-headline--orange ml-8">
                  DE STEMMEN
                </h2>
                <h2 className="propaganda-headline propaganda-headline--medium propaganda-headline--white mt-1 ml-16">
                  VAN VERZET EN VRIJHEID
                </h2>
                <div className="mt-6 ml-4 text-sm font-['Courier_New'] text-[#e0d9c5]/70 uppercase tracking-wider">1940-1945 • Bezettingstijd</div>
              </div>
              
              {/* Typewriter text style */}
              <div className="relative p-6 border border-[#3d3d3d] bg-[#1a1a1a] mb-6">
                {/* Subtle paper texture overlay */}
                <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                
                <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-[#e0d9c5]/90 first-letter:text-2xl first-letter:font-bold first-letter:text-[#FF6B00] first-letter:mr-1 first-letter:float-left">
                  De podcast 'Gezichten van Verzet' brengt de persoonlijke verhalen van verzetsstrijders tijdens de Tweede Wereldoorlog tot leven. 
                  Deze interactieve ervaring geeft je de mogelijkheid om deze verhalen op jouw eigen tempo te ontdekken.
                </p>
                <p className="font-['Courier_New'] text-lg leading-relaxed text-[#e0d9c5]/90">
                  Gebruik de interactieve kaart of verhalentijdlijn om de geschiedenis te verkennen. 
                  Bij elk verhaal kun je direct luisteren naar de bijbehorende podcastaflevering.
                </p>
                
                {/* Torn paper effect on top */}
                <div className="absolute top-0 left-0 right-0 h-3 z-40 -translate-y-3">
                  <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 20" className="fill-[#1a1a1a] opacity-90">
                    <path d="M0,20 Q50,10 100,15 Q150,20 200,10 Q250,0 300,15 Q350,20 400,10 Q450,5 500,15 Q550,20 600,10 Q650,5 700,15 Q750,20 800,10 Q850,5 900,15 Q950,20 1000,10 L1000,20 Z"></path>
                  </svg>
                </div>
                
                {/* Classification stamp */}
                <div className="absolute -top-3 -right-3 rotate-12 z-20 opacity-70">
                  <div className="border-2 border-[#e0d9c5]/40 bg-[#121212] rounded-sm px-3 py-2">
                    <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
                      ARCHIEF
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="bg-[#1a1a1a] p-8 rounded-sm border border-[#3d3d3d] relative overflow-hidden">
              {/* Paper texture overlay */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
              
              <h3 className="font-['Bebas_Neue'] text-2xl mb-5 flex items-center text-[#e0d9c5]">
                <Headphones className="mr-2 text-[#FF6B00]" size={24} />
                <span>Luister hier de podcast</span>
              </h3>
              
              <div className="mb-6 rounded-sm overflow-hidden border border-[#3d3d3d]">
                <iframe 
                  src="https://open.spotify.com/embed/show/0RGLvtxwswF1CVQB4INtS3?utm_source=generator" 
                  width="100%" 
                  height="152" 
                  frameBorder="0" 
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                  title="Gezichten van Verzet"
                ></iframe>
              </div>
              
              <p className="text-sm text-[#e0d9c5]/80 font-['Courier_New']">
                Beluister alle afleveringen van de Gezichten van Verzet podcast serie. 
                Ontdek de verhalen van Nederlandse verzetshelden uit de Tweede Wereldoorlog.
              </p>
              
              <div className="mt-6 pt-5 border-t border-[#3d3d3d] flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <span className="inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-['Courier_New'] text-[#e0d9c5]/70">Live op Spotify</span>
                </div>
                <a 
                  href="https://open.spotify.com/show/0RGLvtxwswF1CVQB4INtS3" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#FF6B00] hover:text-[#e0d9c5] text-sm font-['Courier_New'] font-medium flex items-center gap-1 transition-colors"
                >
                  <span>Open in Spotify</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
              
              {/* Worn corner effect */}
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#1a1a1a] rounded-tl-2xl border-l border-t border-[#3d3d3d] transform rotate-45"></div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Film frame flicker effect - removed to prevent fade-to-black */}
    </section>
  );
}