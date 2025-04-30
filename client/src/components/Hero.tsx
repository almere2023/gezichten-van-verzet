import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="bg-gradient-to-b from-[hsl(var(--memorial-blue-900))] to-[hsl(var(--memorial-blue-800))] text-white relative overflow-hidden">
      {/* Background pattern overlay for more depth and texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      {/* Hero background with subtle animation */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 2 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1600956571049-9aaa86612e6e?auto=format&fit=crop&q=80" 
          alt="Historische foto van Nederlands verzet tijdens WOII" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--memorial-blue-900))] via-transparent to-transparent"></div>
      </motion.div>
      
      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 py-20 md:py-28 relative z-10">
        <AnimatePresence>
          {isVisible && (
            <motion.div 
              className="max-w-2xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8,
                staggerChildren: 0.2
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 leading-tight">
                  <span className="relative inline-block">
                    Gezichten 
                    <motion.span 
                      className="absolute bottom-0 left-0 h-1 bg-[hsl(var(--memorial-orange-500))]" 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.8, duration: 1 }}
                    />
                  </span>
                  {" "}
                  <span className="relative inline-block">
                    van Verzet
                    <motion.span 
                      className="absolute bottom-0 left-0 h-1 bg-[hsl(var(--memorial-orange-500))]" 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 1.2, duration: 1 }}
                    />
                  </span>
                </h2>
              </motion.div>
              
              <motion.p 
                className="text-lg md:text-xl mb-8 text-[hsl(var(--memorial-grey-100))]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Ontdek persoonlijke verhalen van verzetsstrijders via een interactieve podcastervaring die de geschiedenis tastbaar maakt.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link href="#verhalen">
                  <motion.div 
                    className="bg-[hsl(var(--memorial-orange-500))] hover:bg-[hsl(var(--memorial-orange-400))] transition-all duration-200 text-white font-medium py-3 px-6 rounded-md text-center block cursor-pointer shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Begin met luisteren
                  </motion.div>
                </Link>
                
                <Link href="#tijdlijn">
                  <motion.div 
                    className="bg-transparent border border-white hover:bg-white/10 transition-all duration-200 text-white font-medium py-3 px-6 rounded-md text-center block cursor-pointer shadow-md hover:shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Bekijk de tijdlijn
                  </motion.div>
                </Link>
              </motion.div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-[hsl(var(--memorial-orange-500))] opacity-10 blur-3xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.05, 0.15, 0.05],
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 8,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
