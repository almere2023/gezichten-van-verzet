import { Link } from 'wouter';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import verzetswijkImage from '@assets/Verzetswijk_achterzijde.png';
import almereLogoImg from '../assets/1almere-logo.png';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    setIsVisible(true);
    
    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Check on initial load
    checkMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkMobile);
    
    // Clean up
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Setup parallax scrolling effect with layoutEffect false to prevent hydration warnings
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
    layoutEffect: false
  });
  
  // Transform values for parallax elements - disable on mobile
  const backgroundY = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["0%", "60%"]);
  const opacityHeader = useTransform(scrollYProgress, [0, 0.6], [1, isMobile ? 0.7 : 0]);

  return (
    <section ref={sectionRef} className="relative text-white overflow-hidden h-screen">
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
        <motion.div
          style={{ y: backgroundY }}
          className="w-full h-full"
        >
          <img 
            src={verzetswijkImage}
            alt="Gezichten van Verzet - Verzetsheldenportret"
            className="w-full h-full object-cover brightness-90 contrast-110"
          />
        </motion.div>
        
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

      {/* 1Almere logo in top-left corner */}
      <motion.div
        className="absolute top-8 left-8 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <div className="relative p-2 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 shadow-[0_0_25px_rgba(0,0,0,0.3)]">
          <img src={almereLogoImg} alt="1Almere" className="h-12 w-auto" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
        </div>
      </motion.div>

      {/* Content container with parallax effect */}
      <motion.div 
        style={{ 
          y: contentY, 
          opacity: opacityHeader 
        }}
        className="container max-w-6xl h-full mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-center relative z-[5]"
      >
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
                    <div className="max-w-5xl mx-auto flex flex-col items-center">
                      <motion.div
                        className="mb-0 inline-block"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                      >
                        <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-wider leading-[0.9] text-white drop-shadow-[0_5px_15px_rgba(255,255,255,0.2)]">GEZICHTEN</span>
                      </motion.div>
                      
                      <motion.div 
                        className="block"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                      >
                        <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-wider leading-[0.9] text-white drop-shadow-[0_5px_15px_rgba(255,255,255,0.2)]">VAN</span>
                      </motion.div>
                      
                      <motion.div 
                        className="block mt-0"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                      >
                        <span className="inline-block font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-wider leading-[0.9] text-[#FF6B00] drop-shadow-[0_5px_20px_rgba(255,107,0,0.35)]">VERZET</span>
                      </motion.div>
                    </div>
                    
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
                      ></motion.div>
                    </motion.div>
                  </h1>
                </motion.div>
                
                {/* Tagline with improved readability */}
                <motion.p 
                  className="text-xl sm:text-2xl md:text-3xl max-w-3xl mx-auto mb-10 text-white font-light tracking-wide leading-relaxed text-shadow drop-shadow-xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <span className="block">Een podcast over moedige Nederlandse verzetsstrijders</span>
                  <span className="block mt-1">die hun leven riskeerden voor vrijheid en rechtvaardigheid.</span>
                </motion.p>
                
                {/* Geen CTA knoppen meer zoals gevraagd */}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Enhanced scroll indicator - better positioned to avoid text overlap */}
      <motion.div 
        className="absolute bottom-8 right-8 flex flex-col items-center z-30"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10 shadow-lg">
          <span className="text-white/90 text-xs font-medium mb-2 tracking-wide text-center block">Scroll naar beneden</span>
          <motion.div 
            className="w-6 h-12 border-2 border-white/50 rounded-full flex justify-center p-1.5 mx-auto"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <motion.div 
              className="w-1.5 h-2.5 bg-white/90 rounded-full"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            ></motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}