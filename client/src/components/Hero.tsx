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
      {/* Full-screen hero background with parallax effect */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 2.5 }}
      >
        <img 
          src={verzetswijkImage}
          alt="Gezichten van Verzet - Verzetsheldenportret"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay for better text readability */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-[hsla(var(--memorial-blue-950),0.9)] via-[hsla(var(--memorial-blue-900),0.7)] to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        ></motion.div>
      </motion.div>
      
      {/* Atmospheric effects */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[hsl(var(--memorial-orange-500))] blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[hsl(var(--memorial-blue-500))] blur-[80px]"></div>
      </motion.div>

      {/* Animated texture overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Content */}
      <div className="container h-full mx-auto px-6 md:px-8 flex items-center relative z-10">
        <div className="w-full md:max-w-3xl">
          <AnimatePresence>
            {isVisible && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                {/* Dramatic cinematic title */}
                <motion.div 
                  className="overflow-hidden mb-4"
                  initial={{ y: 50 }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
                    <motion.span 
                      className="block relative inline-block mb-2"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                    >
                      Gezichten
                      <motion.span 
                        className="absolute -bottom-1 md:-bottom-2 left-0 h-[3px] md:h-1 bg-[hsl(var(--memorial-orange-500))]" 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                      />
                    </motion.span>
                    <motion.span 
                      className="block relative inline-block"
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      van Verzet
                      <motion.span 
                        className="absolute -bottom-1 md:-bottom-2 left-0 h-[3px] md:h-1 bg-[hsl(var(--memorial-orange-500))]" 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1.4, duration: 0.8 }}
                      />
                    </motion.span>
                  </h1>
                </motion.div>
                
                <motion.p 
                  className="text-lg sm:text-xl md:text-2xl max-w-2xl mb-8 text-[hsl(var(--memorial-grey-200))] font-light"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Een podcast over moedige Nederlandse verzetsstrijders 
                  die hun leven riskeerden voor vrijheid en rechtvaardigheid.
                </motion.p>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-5 mt-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <Link href="#verhalen">
                    <motion.div 
                      className="group bg-gradient-to-r from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-400))] text-white font-medium py-4 px-8 rounded-md text-center block cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-lg relative">
                        Begin met luisteren
                        <span className="absolute -right-6 opacity-0 group-hover:opacity-100 group-hover:right-0 transition-all duration-300">→</span>
                      </span>
                    </motion.div>
                  </Link>
                  

                </motion.div>
                
                {/* Animated badge for attention */}
                <motion.div
                  className="absolute top-[-50px] right-[-50px] md:top-auto md:right-[-100px] md:bottom-[-50px] bg-gradient-to-br from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-600))] text-white px-6 py-3 rounded-full shadow-lg transform rotate-12"
                  initial={{ opacity: 0, scale: 0.8, rotate: 20 }}
                  animate={{ opacity: 1, scale: 1, rotate: 12 }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                  whileHover={{ scale: 1.05, rotate: 5 }}
                >
                  <span className="text-sm md:text-base font-medium">4 Nieuwe Afleveringen</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Subtle scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/80 text-sm mb-2">Scroll naar beneden</span>
        <motion.div 
          className="w-8 h-14 border-2 border-white/30 rounded-full flex justify-center p-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-1 h-3 bg-white rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
