
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import samuelImage from "@assets/Samuel_Esmeijer(c)OGS.jpg";
import reinderdeLangeImage from "@assets/Reinder de Lange(c)OGS.jpg";
import helenaKuipersImage from "@assets/Helena_Kuipers_Rietberg(c)OGS.jpg";
import fransDuwaerImage from "@assets/Frans_Duwaer(c)OGS.png";

export default function Introduction() {
  // State to track which image is currently visible
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const resistanceImages = [
    { src: samuelImage, name: "Samuel Esmeijer" },
    { src: reinderdeLangeImage, name: "Reinder de Lange" },
    { src: helenaKuipersImage, name: "Helena Kuipers-Rietberg" },
    { src: fransDuwaerImage, name: "Frans Duwaer" }
  ];

  // Effect to cycle through images
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex(prev => (prev + 1) % resistanceImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [resistanceImages.length]);

  return (
    <section className="py-16 md:py-24 px-4 bg-[#121212] relative overflow-hidden text-[#e0d9c5]">
      {/* Film grain and paper texture overlays */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
      
      {/* Film scratches effect */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>
      
      {/* Ambient light effects */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#FF6B00] opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#3a3a3a] opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            {/* Typographic header with war-time feel */}
            <div className="border-l-4 border-[#FF6B00] pl-4 mb-6">
              <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-2 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                De stemmen van verzet en vrijheid
              </h2>
              <div className="text-sm font-['Courier_New'] text-white/80 uppercase tracking-wider">1940-1945 • Bezettingstijd</div>
            </div>
          </motion.div>
          
          <div className="flex flex-col md:flex-row gap-8 items-stretch">
            {/* Left side - Text content */}
            <motion.div 
              className="w-full md:w-3/5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Text box with stamp and wartime styling */}
              <div className="relative p-6 border border-[#3d3d3d] bg-[#1a1a1a] h-full">
                {/* Paper texture overlay */}
                <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                
                <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-white first-letter:text-2xl first-letter:font-bold first-letter:text-[#FF6B00] first-letter:mr-1 first-letter:float-left">
                  Welkom bij Gezichten van de Verzetswijk, een podcast van 1Almere.
                </p>
                <p className="font-['Courier_New'] mb-5 text-lg leading-relaxed text-white">
                  Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen.
                </p>
                <p className="font-['Courier_New'] text-lg leading-relaxed text-white">
                  We wilden de verhalen van toen vertellen met de middelen van nu. We wilden laten zien wat er vandaag de dag technisch mogelijk is.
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
            
            {/* Right side - War-themed photo showcase - alleen zichtbaar op tablet en desktop */}
            <motion.div 
              className="hidden md:block md:w-2/5 relative min-h-[350px]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Film strip design for the photo container */}
              <div className="relative h-full border-x-8 border-y-12 border-[#181818] bg-[#0c0c0c] shadow-xl overflow-hidden">
                {/* Film strip holes */}
                <div className="absolute top-0 left-0 w-full flex justify-around -mt-7 z-20">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-4 h-4 rounded-full border border-[#333] bg-[#0c0c0c]"></div>
                  ))}
                </div>
                <div className="absolute bottom-0 left-0 w-full flex justify-around -mb-7 z-20">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-4 h-4 rounded-full border border-[#333] bg-[#0c0c0c]"></div>
                  ))}
                </div>
                
                {/* Film scratches overlay */}
                <div className="absolute inset-0 pointer-events-none z-10 opacity-15 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>
                
                {/* Main photo content */}
                <div className="h-full">
                  <AnimatePresence mode="wait">
                    {resistanceImages.map((image, index) => (
                      index === activeImageIndex && (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1 }}
                          className="w-full h-full"
                        >
                          <img 
                            src={image.src} 
                            alt={image.name} 
                            className="w-full h-full object-cover object-center grayscale contrast-110"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                            <p className="text-white font-['Courier_New'] text-xs tracking-widest">
                              {image.name}
                            </p>
                          </div>
                          {/* Timestamp style overlay */}
                          <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded-sm">
                            <p className="text-white/70 font-['Courier_New'] text-xs tracking-wide">
                              1940-1945
                            </p>
                          </div>
                        </motion.div>
                      )
                    ))}
                  </AnimatePresence>
                </div>
                
                {/* Frame edge lighting effect */}
                <div className="absolute inset-0 pointer-events-none shadow-inner"></div>
              </div>
              
              {/* Decorative element - Paperclip */}
              <div className="absolute -top-3 -left-2 w-8 h-16 border-l-2 border-t-2 border-b-2 border-r-0 border-[#aaa] rounded-l-full z-30 transform rotate-12"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}