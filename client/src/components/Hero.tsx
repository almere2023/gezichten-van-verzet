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
      {/* Base dark background */}
      <div className="absolute inset-0 bg-black z-0"></div>
      
      {/* Film grain effect for vintage look */}
      <div className="absolute inset-0 z-[1] opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      
      {/* Full-screen background with dramatic effect */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-[2]"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <img 
          src={verzetswijkImage}
          alt="Gezichten van Verzet - Verzetsheldenportret"
          className="w-full h-full object-cover brightness-90 contrast-110"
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
                  <h1 className="px-4 text-center">
                    <motion.div
                      className="mb-3 inline-block"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                    >
                      <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] text-white drop-shadow-[0_5px_15px_rgba(255,255,255,0.2)]">GEZICHTEN VAN</span>
                    </motion.div>
                    
                    <motion.div 
                      className="block mt-0"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.9] text-[#FF6B00] drop-shadow-[0_5px_20px_rgba(255,107,0,0.35)]">VERZET</span>
                    </motion.div>
                    
                    <motion.div 
                      className="w-32 h-2 bg-gradient-to-r from-[#FF6B00] to-[#FF8A3D] mx-auto rounded-full mt-5 relative overflow-hidden"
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
                  <a href="#resistance-stories">
                    <motion.div 
                      className="group relative overflow-hidden bg-gradient-to-r from-[#FF6B00] to-[#FF8A3D] text-white font-medium py-5 px-12 rounded-lg text-center block cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 border border-orange-400/30"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button hover effect - light sweep */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out"></span>
                      
                      <span className="relative text-xl tracking-wide inline-flex items-center">
                        Bekijk verhalen
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </motion.div>
                  </a>
                  
                  <a 
                    href="https://open.spotify.com/show/0RGLvtxwswF1CVQB4INtS3" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <motion.div 
                      className="group relative overflow-hidden bg-[#121212] text-white font-medium py-5 px-12 rounded-lg text-center block cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 border border-[#FF6B00]/30"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Button hover effect - light sweep */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out"></span>
                      
                      <span className="relative text-xl tracking-wide inline-flex items-center">
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"></path>
                        </svg>
                        Luister op Spotify
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </motion.div>
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Enhanced scroll indicator - better centered */}
      <motion.div 
        className="absolute bottom-10 left-0 right-0 mx-auto w-max flex flex-col items-center z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/90 text-sm font-medium mb-2 tracking-wide text-center">Scroll naar beneden</span>
        <motion.div 
          className="w-8 h-16 border-2 border-white/50 rounded-full flex justify-center p-2 mx-auto"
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