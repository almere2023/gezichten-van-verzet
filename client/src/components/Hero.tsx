import { Link } from 'wouter';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="bg-[hsl(var(--memorial-blue-800))] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1600956571049-9aaa86612e6e?auto=format&fit=crop&q=80" 
          alt="Historische foto van Nederlands verzet tijdens WOII" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 relative z-1">
        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Beleef de verhalen van 4 & 5 mei interactief
          </h2>
          <p className="text-lg md:text-xl mb-6 text-[hsl(var(--memorial-grey-100))]">
            Ontdek persoonlijke verhalen van verzetsstrijders via een interactieve podcastervaring die de geschiedenis tastbaar maakt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#verhalen">
              <motion.a 
                className="bg-[hsl(var(--memorial-orange-500))] hover:bg-[hsl(var(--memorial-orange-400))] transition-colors duration-200 text-white font-medium py-3 px-6 rounded-md text-center block"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Begin met luisteren
              </motion.a>
            </Link>
            <Link href="#over">
              <motion.a 
                className="bg-transparent border border-white hover:bg-white/10 transition-colors duration-200 text-white font-medium py-3 px-6 rounded-md text-center block"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Over dit project
              </motion.a>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
