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
      {/* Dramatic background with film grain effect */}
      <div className="absolute inset-0 bg-black z-0"></div>
      
      {/* Film grain effect for vintage look */}
      <div className="absolute inset-0 z-[1] opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      
      {/* Full-screen background with cinematic effect */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-[2]"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <img 
          src={verzetswijkImage}
          alt="Gezichten van Verzet - Verzetsheldenportret"
          className="w-full h-full object-cover"
        />
        
        {/* Dramatic lighting overlay with better readability */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-black via-[rgba(0,0,0,0.85)] to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 2 }}
        ></motion.div>
        
        {/* Additional vignette for cinematic look */}
        <div className="absolute inset-0 box-border bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.6)_80%)]"></div>
      </motion.div>
      
      {/* Cinematic light beams */}
      <motion.div 
        className="absolute inset-0 z-[3] pointer-events-none opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <div className="absolute top-0 left-1/4 w-[600px] h-[80vh] bg-gradient-to-b from-blue-500/10 via-blue-500/5 to-transparent skew-x-12 transform -rotate-12 blur-2xl"></div>
        <div className="absolute top-0 right-1/4 w-[500px] h-[90vh] bg-gradient-to-b from-orange-500/10 via-orange-500/5 to-transparent skew-x-12 transform rotate-12 blur-2xl"></div>
      </motion.div>
      
      {/* Atmospheric glows */}
      <motion.div 
        className="absolute inset-0 z-[3] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[hsl(var(--memorial-orange-500))] blur-[120px] opacity-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[hsl(var(--memorial-blue-500))] blur-[120px] opacity-10"></div>
      </motion.div>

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
                  <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] text-shadow-lg">
                    <motion.span 
                      className="block relative inline-block mb-3"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                    >
                      <span className="bg-gradient-to-r from-white via-white to-orange-200 text-transparent bg-clip-text">Gezichten</span>
                      <motion.span 
                        className="absolute -bottom-2 md:-bottom-3 left-0 right-0 mx-auto h-[3px] md:h-[6px] bg-gradient-to-r from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-400))]" 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1.2, duration: 1 }}
                      />
                    </motion.span>
                    <motion.span 
                      className="block relative inline-block"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      <span className="bg-gradient-to-r from-white via-white to-orange-200 text-transparent bg-clip-text">van Verzet</span>
                      <motion.span 
                        className="absolute -bottom-2 md:-bottom-3 left-0 right-0 mx-auto h-[3px] md:h-[6px] bg-gradient-to-r from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-400))]" 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1.4, duration: 1 }}
                      />
                    </motion.span>
                  </h1>
                </motion.div>
                
                {/* Tagline with improved readability */}
                <motion.p 
                  className="text-xl sm:text-2xl md:text-3xl max-w-2xl mx-auto mb-10 text-white font-light tracking-wide leading-relaxed text-shadow drop-shadow-xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Een podcast over moedige Nederlandse verzetsstrijders 
                  <span className="block mt-1">die hun leven riskeerden voor vrijheid en rechtvaardigheid.</span>
                </motion.p>
                
                {/* Call to action button with enhanced animation */}
                <motion.div 
                  className="flex flex-col sm:flex-row justify-center gap-5 mt-10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <Link href="#verhalen">
                    <motion.div 
                      className="group relative overflow-hidden bg-gradient-to-r from-[hsl(var(--memorial-orange-600))] to-[hsl(var(--memorial-orange-500))] text-white font-medium py-5 px-12 rounded-lg text-center block cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 border border-orange-400/30"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button hover effect - light sweep */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out"></span>
                      
                      <span className="relative text-xl tracking-wide inline-flex items-center">
                        Begin met luisteren
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
                
                {/* Eye-catching badge with improved visibility */}
                <motion.div
                  className="absolute top-auto right-[-30px] md:top-auto md:right-[-50px] md:bottom-[-50px] bg-gradient-to-br from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-600))] text-white px-8 py-4 rounded-full shadow-xl transform rotate-12 border-2 border-orange-400/30"
                  initial={{ opacity: 0, scale: 0.8, rotate: 20 }}
                  animate={{ opacity: 1, scale: 1, rotate: 12 }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                  whileHover={{ scale: 1.05, rotate: 5 }}
                >
                  <span className="text-base md:text-lg font-bold tracking-wide">4 Nieuwe Afleveringen</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/90 text-sm font-medium mb-2 tracking-wide">Scroll naar beneden</span>
        <motion.div 
          className="w-8 h-16 border-2 border-white/50 rounded-full flex justify-center p-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-2 h-3 bg-white/90 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
