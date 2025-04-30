import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import verzetswijkImage from '@assets/Verzetswijk_achterzijde.png';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative text-white overflow-hidden h-screen">
      {/* Vintage paper texture and dark background */}
      <div className="absolute inset-0 bg-[#121212] z-0"></div>
      
      {/* Heavy film grain effect for war-time footage look */}
      <div className="absolute inset-0 z-[1] opacity-40 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      
      {/* Subtle paper texture */}
      <div className="absolute inset-0 z-[1] opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
      
      {/* Vintage film scratches and dust effect */}
      <div className="absolute inset-0 z-[2] opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>
      
      {/* Full-screen background with cinematic war-documentary effect */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-[2]"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
      >
        <img 
          src={verzetswijkImage}
          alt="Gezichten van Verzet - Verzetsheldenportret"
          className="w-full h-full object-cover grayscale contrast-125 brightness-75 sepia-[0.15]"
        />
        
        {/* Heavy dramatic lighting overlay for war-time documentary feel */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-black via-[rgba(0,0,0,0.9)] to-black/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 2 }}
        ></motion.div>
        
        {/* Enhanced intense vignette for war-time footage look */}
        <div className="absolute inset-0 box-border bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.8)_70%)]"></div>
      </motion.div>
      
      {/* Wartime spotlight and searchlight effects */}
      <motion.div 
        className="absolute inset-0 z-[3] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <div className="absolute top-0 left-1/4 w-[400px] h-[80vh] bg-gradient-to-b from-[#b8cce0]/10 via-[#b8cce0]/5 to-transparent skew-x-12 transform -rotate-12 blur-xl"></div>
        <div className="absolute top-0 right-1/3 w-[300px] h-[90vh] bg-gradient-to-b from-[#e0c9b8]/10 via-[#e0c9b8]/5 to-transparent skew-x-12 transform rotate-12 blur-xl"></div>
      </motion.div>
      
      {/* Dust particles floating in the air */}
      <div className="absolute inset-0 z-[3] opacity-30 mix-blend-screen">
        <div className="absolute w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4wNSIgbnVtT2N0YXZlcz0iMiIgc2VlZD0iNSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAxIDAgMCAwIDAgMSAwIDAgMCAwIDEgMCAwIDAgMCAuNyAwIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')]"></div>
      </div>
         
      {/* Content container */}
      <div className="container max-w-6xl h-full mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-center relative z-[5]">
        <div className="w-full md:w-4/5 lg:w-4/5 text-center">
          <AnimatePresence>
            {isVisible && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                {/* Cinematic title with staggered reveal */}
                <motion.div 
                  className="overflow-hidden mb-10"
                  initial={{ y: 50 }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3, duration: 1 }}
                >
                  <h1 className="px-4 text-center">
                    <motion.div
                      className="mb-3 inline-block"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                    >
                      <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] text-[#e0d9c5] drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">GEZICHTEN VAN</span>
                    </motion.div>
                    
                    <motion.div 
                      className="block mt-0"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] text-[#FF6B00] drop-shadow-[0_5px_20px_rgba(155,58,0,0.35)]">VERZET</span>
                    </motion.div>
                    
                    <motion.div 
                      className="w-32 h-2 bg-gradient-to-r from-[#9b3a00] to-[#FF6B00] mx-auto rounded-full mt-5 relative overflow-hidden"
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "10rem", opacity: 1 }}
                      transition={{ delay: 1.0, duration: 1.2 }}
                    >
                      <motion.div
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", repeatDelay: 0.5 }}
                      />
                    </motion.div>
                  </h1>
                </motion.div>
                
                {/* Vintage-style stamp */}
                <motion.div
                  className="absolute right-0 top-0 md:right-20 md:top-20 rotate-12 opacity-70"
                  initial={{ opacity: 0, scale: 0.8, rotate: 20 }}
                  animate={{ opacity: 0.7, scale: 1, rotate: 12 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                >
                  <div className="w-24 h-24 border-4 border-[#e0d9c5]/40 rounded-md flex flex-col items-center justify-center px-2 py-4">
                    <div className="text-[#e0d9c5] text-center">
                      <div className="text-sm font-['Courier_New'] tracking-wide font-bold">1940</div>
                      <div className="text-xs my-1 border-t border-b border-[#e0d9c5]/30 py-1 px-2">BEZET</div>
                      <div className="text-sm font-['Courier_New'] tracking-wide font-bold">1945</div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Tagline with worn, vintage look */}
                <motion.div 
                  className="relative max-w-2xl mx-auto mb-10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  {/* Vintage paper texture behind text */}
                  <div className="absolute inset-0 -m-4 bg-[#e0d9c5]/5 rounded-sm z-[-1] border border-[#e0d9c5]/10"></div>
                  
                  <p className="text-xl sm:text-2xl md:text-3xl text-[#e0d9c5] font-light tracking-wide leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] py-4">
                    Een podcast over moedige Nederlandse verzetsstrijders 
                    <span className="block mt-1">die hun leven riskeerden voor vrijheid.</span>
                  </p>
                </motion.div>
                
                {/* Typewriter text with war-time feel */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.5 }}
                  className="mb-8 border-t border-[#e0d9c5]/20 pt-4 max-w-xl mx-auto"
                >
                  <p className="font-['Courier_New'] text-[#e0d9c5]/70 text-sm md:text-base italic">
                    "In tijden van onderdrukking is stilte geen optie. Deze helden kozen voor verzet."
                  </p>
                </motion.div>
                
                {/* Call to action button with aged, war-time aesthetic */}
                <motion.div 
                  className="flex flex-col sm:flex-row justify-center gap-5 mt-10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <Link href="#verhalen">
                    <motion.div 
                      className="group relative overflow-hidden bg-[#9b3a00] text-[#e0d9c5] font-medium py-5 px-12 rounded-sm text-center block cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 border border-[#e0d9c5]/20"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Aged paper texture overlay */}
                      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                      
                      {/* Button hover effect - light sweep */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out"></span>
                      
                      <span className="relative text-xl tracking-wide inline-flex items-center font-['Bebas_Neue']">
                        BEKIJK VERHALEN
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Film frame flicker effect */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <motion.div 
          className="absolute inset-0 bg-black"
          animate={{ opacity: [0, 0.03, 0, 0.02, 0] }}
          transition={{ repeat: Infinity, duration: 10, times: [0, 0.2, 0.3, 0.35, 0.4] }}
        />
      </div>

      {/* Film projection line effect */}
      <motion.div 
        className="absolute top-0 bottom-0 w-px bg-white/30 z-20 pointer-events-none"
        style={{ left: '30%' }}
        animate={{ opacity: [0, 0.4, 0] }}
        transition={{ repeat: Infinity, duration: 8, times: [0, 0.02, 0.04] }}
      />
      <motion.div 
        className="absolute top-0 bottom-0 w-px bg-white/30 z-20 pointer-events-none"
        style={{ left: '70%' }}
        animate={{ opacity: [0, 0.4, 0] }}
        transition={{ repeat: Infinity, duration: 12, times: [0, 0.02, 0.04] }}
      />
      
      {/* Enhanced scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[#e0d9c5]/90 text-sm font-['Courier_New'] mb-2 tracking-wide">SCROLL NAAR BENEDEN</span>
        <motion.div 
          className="w-8 h-16 border-2 border-[#e0d9c5]/50 rounded-full flex justify-center p-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-2 h-3 bg-[#e0d9c5]/90 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}