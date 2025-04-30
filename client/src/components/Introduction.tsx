
import { motion } from 'framer-motion';
import samuelImage from "@assets/Samuel_Esmeijer(c)OGS.jpg";
import reinderdeLangeImage from "@assets/Reinder de Lange(c)OGS.jpg";
import helenaKuipersImage from "@assets/Helena_Kuipers_Rietberg(c)OGS.jpg";
import fransDuwaerImage from "@assets/Frans_Duwaer(c)OGS.png";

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
        <div className="max-w-4xl mx-auto">
          {/* Photo collage of resistance heroes */}
          <div className="mb-10 relative h-64 md:h-80 overflow-hidden rounded-md shadow-xl border border-[#3d3d3d]">
            <div className="absolute w-full h-full">
              <div className="grid grid-cols-4 gap-1 h-full">
                <div className="relative transform hover:scale-105 transition-transform duration-500 cursor-pointer group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#121212]/90 z-10"></div>
                  <img src={samuelImage} alt="Samuel Esmeijer" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-2 left-2 text-xs font-['Courier_New'] text-white/80 z-20 text-shadow">Samuel Esmeijer</div>
                  <div className="absolute inset-0 bg-[#FF6B00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                </div>
                <div className="relative transform hover:scale-105 transition-transform duration-500 cursor-pointer group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#121212]/90 z-10"></div>
                  <img src={reinderdeLangeImage} alt="Reinder de Lange" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-2 left-2 text-xs font-['Courier_New'] text-white/80 z-20 text-shadow">Reinder de Lange</div>
                  <div className="absolute inset-0 bg-[#FF6B00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                </div>
                <div className="relative transform hover:scale-105 transition-transform duration-500 cursor-pointer group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#121212]/90 z-10"></div>
                  <img src={helenaKuipersImage} alt="Helena Kuipers-Rietberg" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-2 left-2 text-xs font-['Courier_New'] text-white/80 z-20 text-shadow">Helena Kuipers</div>
                  <div className="absolute inset-0 bg-[#FF6B00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                </div>
                <div className="relative transform hover:scale-105 transition-transform duration-500 cursor-pointer group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#121212]/90 z-10"></div>
                  <img src={fransDuwaerImage} alt="Frans Duwaer" className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-2 left-2 text-xs font-['Courier_New'] text-white/80 z-20 text-shadow">Frans Duwaer</div>
                  <div className="absolute inset-0 bg-[#FF6B00]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                </div>
              </div>
            </div>
            {/* Overlay with aged paper texture */}
            <div className="absolute inset-0 mix-blend-overlay opacity-15 pointer-events-none" style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='500'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.65' seed='0'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.5 0'/%3E%3C/filter%3E%3Crect width='500' height='500' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")` 
            }}></div>
            
            {/* Vintage film strip frame */}
            <div className="absolute top-0 left-0 w-full h-8 bg-[#101010] flex items-center justify-around">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-3 h-3 rounded-full border border-[#2d2d2d]"></div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 w-full h-8 bg-[#101010] flex items-center justify-around">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-3 h-3 rounded-full border border-[#2d2d2d]"></div>
              ))}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Typographic header with war-time feel */}
            <div className="border-l-4 border-[#FF6B00] pl-4 mb-6">
              <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-2 text-[#e0d9c5] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                De stemmen van verzet en vrijheid
              </h2>
              <div className="text-sm font-['Courier_New'] text-[#e0d9c5]/70 uppercase tracking-wider">1940-1945 • Bezettingstijd</div>
            </div>
            
            {/* Typewriter text style */}
            <div className="relative p-6 border border-[#3d3d3d] bg-[#1a1a1a] mb-6">
              {/* Subtle paper texture overlay */}
              <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
              
              <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-[#e0d9c5]/90 first-letter:text-2xl first-letter:font-bold first-letter:text-[#FF6B00] first-letter:mr-1 first-letter:float-left">
                Welkom bij Gezichten van de Verzetswijk, een podcast van 1Almere.
              </p>
              <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-[#e0d9c5]/90">
                Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen.
              </p>
              <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-[#e0d9c5]/90">
                We wilden de verhalen van toen vertellen met de middelen van nu. We wilden laten zien wat er vandaag de dag technisch mogelijk is. Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. Met deze serie onderzochten we hoe je AI op een transparante, zorgvuldige manier kunt inzetten bij het reconstrueren van historische verhalen.
              </p>
              <p className="font-['Courier_New'] text-lg leading-relaxed text-[#e0d9c5]/90">
                Met deze special kun je ook zelf kiezen wat jij gedaan zou hebben, stel jij had in de schoenen van Samuel, Reinder, Helena of Frans gestaan.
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
      </div>
      
      {/* Film frame flicker effect - removed to prevent fade-to-black */}
    </section>
  );
}