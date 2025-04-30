import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Story } from '@shared/schema';
import { Link } from 'wouter';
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
        <Link href={`/verhaal/${story.id}`}>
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
              <Headphones className="w-6 h-6 text-[#FF6B00]" />
            </div>
            
            <div className="flex-grow text-white">
              <div className="text-sm font-bold">{`Aflevering ${story.id}`}</div>
              <div className="text-xs font-medium">Beluister het verhaal</div>
            </div>
            
            {/* Arrow indicator for action */}
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </motion.div>
        </Link>
        
        {/* Bottom metadata with timeframe */}
        <div className="flex justify-between items-center">
          <div className="flex items-center text-[hsl(var(--memorial-grey-500))] text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span className="font-medium">{story.timeframe}</span>
          </div>
          
          <Link href={`/verhaal/${story.id}`}>
            <span className="text-[#FF6B00] hover:text-[#FF8A3D] flex items-center text-sm font-bold cursor-pointer transition-colors">
              <span>Meer lezen</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
