import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Story } from '@shared/schema';
import { Calendar, Headphones, Clock } from 'lucide-react';
import samuelFoto from '../assets/Samuel_Esmeijer(c)OGS.jpg';
import helenaFoto from '../assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderFoto from '../assets/Reinder de Lange(c)OGS.jpg';
import fransFoto from '../assets/Frans_Duwaer(c)OGS.png';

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
  rest: { scale: 1.0, filter: "brightness(1.0)" },
  hover: { 
    scale: 1.07,
    filter: "brightness(1.1)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const buttonVariants = {
  rest: { scale: 1, boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.15)" },
  hover: { 
    scale: 1.05, 
    boxShadow: "0px 5px 20px rgba(255, 107, 0, 0.25)",
    y: -2,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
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

  // Debug log removed
  
  return (
    <motion.div 
      ref={cardRef}
      className="bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl border border-gray-100 hero-card-glow"
      variants={cardVariants}
      animate={controls}
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="aspect-[4/5] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF6B00]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
        <motion.div 
          className="h-full w-full"
          variants={imageVariants}
        >
          <img 
            src={
              story.id === 1 ? samuelFoto : 
              story.id === 2 ? reinderFoto :
              story.id === 3 ? helenaFoto :
              story.id === 4 ? fransFoto :
              story.imageUrl
            } 
            alt={story.title} 
            className="w-full h-full object-cover object-top"
          />
        </motion.div>
        
        {/* Gradient overlay with enhanced visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* We remove the location badge as requested */}
        
        {/* Duration badge - moved to top-left since location is removed */}
        <div className="absolute top-4 left-4 z-10">
          <div className="flex items-center bg-[#FF6B00] text-white px-3 py-1 rounded-full shadow-md">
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
        
        {/* Bottom metadata with timeframe */}
        <div className="flex justify-between items-center">
          <div className="flex items-center text-[#666] text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span className="font-medium">{story.timeframe}</span>
          </div>
          
          <div>
            <span className="text-[#FF6B00] hover:text-[#FF8A3D] flex items-center text-sm font-bold cursor-pointer transition-colors">
              <span>Luister naar mijn verhaal</span>
              <Headphones className="w-4 h-4 ml-1" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
