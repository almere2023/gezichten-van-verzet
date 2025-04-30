import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Story } from '@shared/schema';
import { Calendar, ChevronRight, Play, Headphones, MapPin, Clock } from 'lucide-react';

interface StoryCardProps {
  story: Story;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6
    }
  }
};

const imageVariants = {
  rest: { scale: 1.0 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

const buttonVariants = {
  rest: { scale: 1, boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.15)" },
  hover: { 
    scale: 1.05, 
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)",
    transition: { duration: 0.3, ease: "easeOut" }
  },
  tap: { scale: 0.98 }
};

export default function StoryCard({ story }: StoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Add subtle floating animation
  useEffect(() => {
    const randomDelay = Math.random() * 2;
    controls.start({
      y: [0, -5, 0],
      transition: { 
        delay: randomDelay,
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    });
  }, [controls]);

  return (
    <motion.div 
      ref={cardRef}
      className="bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl border border-gray-100"
      variants={cardVariants}
      animate={controls}
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <motion.div 
          className="h-full w-full"
          variants={imageVariants}
        >
          <img 
            src={story.imageUrl} 
            alt={story.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Gradient overlay with enhanced visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Location badge with icon and enhanced style */}
        <div className="absolute top-4 left-4 z-10">
          <div className="flex items-center bg-[#FF6B00] text-white px-3 py-1 rounded-full shadow-md">
            <MapPin className="w-3 h-3 mr-1" />
            <span className="text-xs font-medium tracking-wide">{story.location}</span>
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full shadow-md">
            <Clock className="w-3 h-3 mr-1" />
            <span className="text-xs font-medium">{story.duration}</span>
          </div>
        </div>
        
        {/* Title and subtitle overlay on the image */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h3 className="font-['Bebas_Neue'] text-2xl tracking-wide mb-1 text-shadow-lg">{story.title}</h3>
          <p className="text-sm text-white/90 line-clamp-2 text-shadow">
            {story.subtitle}
          </p>
        </div>
      </div>
      
      <div className="p-5">
        {/* Spotify player preview with enhanced styling */}
        <a 
          href={story.spotifyUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div 
            className="bg-gradient-to-r from-[#FF6B00] to-[#FF8A3D] rounded-lg p-4 mb-4 flex items-center gap-3 cursor-pointer relative overflow-hidden"
            variants={buttonVariants}
            whileTap="tap"
          >
            {/* Background effect */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPjwvc3ZnPg==')] opacity-20" />
            
            {/* Light sweep effect on hover */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
              animate={isHovered ? { x: ['100%', '-100%'] } : { x: '-100%' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            
            {/* Play button with enhanced styling */}
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-2 flex-shrink-0 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 0C5.4 0 0 5.4 0 12C0 18.6 5.4 24 12 24C18.66 24 24 18.6 24 12C24 5.4 18.66 0 12 0ZM17.521 17.34C17.281 17.699 16.861 17.82 16.5 17.579C13.68 15.9 10.14 15.6 5.939 16.561C5.521 16.68 5.1 16.439 4.979 16.02C4.859 15.6 5.1 15.18 5.52 15.06C10.14 13.979 14.1 14.34 17.279 16.26C17.639 16.5 17.76 16.979 17.521 17.34ZM18.961 14.04C18.66 14.46 18.12 14.64 17.7 14.34C14.46 12.36 9.54 11.819 5.76 13.08C5.281 13.26 4.74 13.02 4.56 12.54C4.381 12.06 4.62 11.52 5.101 11.34C9.48 9.9 14.939 10.5 18.66 12.78C19.08 13.02 19.26 13.62 18.961 14.04ZM19.081 10.68C15.24 8.4 8.82 8.16 5.16 9.301C4.56 9.48 3.96 9.18 3.78 8.58C3.6 7.98 3.9 7.38 4.5 7.2C8.76 5.88 15.78 6.18 20.22 8.82C20.76 9.12 20.94 9.84 20.64 10.38C20.341 10.86 19.62 11.04 19.081 10.68Z" fill="#FF6B00"/>
              </svg>
            </div>
            
            <div className="flex-grow text-white">
              <div className="text-sm font-bold">Aflevering: {story.title.split('–')[0].trim()}</div>
              <div className="text-xs font-medium">Luister op Spotify</div>
            </div>
            
            {/* Arrow indicator for action */}
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </div>
          </motion.div>
        </a>
        
        {/* Bottom metadata with timeframe */}
        <div className="flex justify-between items-center">
          <div className="flex items-center text-[#666] text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span className="font-medium">{story.timeframe}</span>
          </div>
          
          <div>
            <span className="text-[#FF6B00] hover:text-[#FF8A3D] flex items-center text-sm font-bold cursor-pointer transition-colors">
              <span>Meer lezen</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
