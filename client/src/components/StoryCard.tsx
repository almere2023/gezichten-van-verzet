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
  },
  hover: {
    y: -8,
    scale: 1.02,
    transition: { 
      duration: 0.4, 
      ease: [0.22, 1, 0.36, 1] 
    }
  },
  tap: { 
    scale: 0.98,
    y: -5,
    transition: { duration: 0.1 }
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
    boxShadow: "0px 5px 20px rgba(155, 58, 0, 0.25)",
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

  return (
    <motion.div 
      ref={cardRef}
      className="bg-[#1a1a1a] overflow-hidden transition-all duration-500 border border-[#3d3d3d] relative rounded-lg py-4 h-full flex flex-col shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
      variants={cardVariants}
      animate={controls}
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Vintage paper/card texture */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

      {/* Film scratches effect */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>

      {/* Torn paper edge effect on top */}
      <div className="absolute top-0 left-0 right-0 h-2 z-30">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 20" className="fill-[#1a1a1a] opacity-90">
          <path d="M0,20 Q50,10 100,15 Q150,20 200,10 Q250,0 300,15 Q350,20 400,10 Q450,5 500,15 Q550,20 600,10 Q650,5 700,15 Q750,20 800,10 Q850,5 900,15 Q950,20 1000,10 L1000,20 Z"></path>
        </svg>
      </div>

      {/* Film strip effect at the top */}
      <div className="h-4 w-full flex justify-between px-2 bg-black">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-2 h-full bg-[#333]"></div>
        ))}
      </div>
      
      <div className="aspect-[4/5] relative overflow-hidden group">
        {/* Sepia tone overlay for war-time atmosphere */}
        <div className="absolute inset-0 bg-[#e0d9c5]/10 mix-blend-multiply z-10"></div>

        {/* Vignette effect */}
        <div className="absolute inset-0 box-border bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.6)_80%)] z-10"></div>

        {/* Orange highlight on hover */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#9b3a00]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
        
        {/* Fingerprint overlay - only visible on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-700 z-10">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
            <path d="M50 5C76.5 5 95 23.5 95 50S76.5 95 50 95 5 76.5 5 50 23.5 5 50 5" fill="#fff" fillOpacity=".15"/>
            <path d="M50 2C22.4 1 0 23.4 0 51s22.4 49 49.9 49C1.7 70 29.9 99 57.5 99s49-22.4 49-49.9S84.1 1 56.5 1c-2.2 0-4.4 0-6.5.1z" fill="#fff" fillOpacity=".15"/>
          </svg>
        </div>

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
            className="w-full h-full object-cover object-top brightness-90 contrast-110 grayscale-[30%] sepia-[15%]"
          />
        </motion.div>

        {/* Film grain overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')] z-10"></div>

        {/* Gradient overlay with enhanced visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10"></div>

        {/* Duration badge with vintage look */}
        <div className="absolute top-3 left-3 z-20 flex items-center space-x-1 bg-black/70 backdrop-blur-sm text-white text-xs py-1 px-2 rounded-sm border border-white/20">
          <Clock className="w-3 h-3" />
          <span className="font-['Courier_New']">{story.duration || '30 min'}</span>
        </div>

        {/* Classified/restricted stamp effect */}
        <div className="absolute top-3 right-3 rotate-12 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="text-white border border-white/30 px-2 py-1 text-xs font-['Courier_New'] font-bold tracking-wider">
            VERZET
          </div>
        </div>
      </div>

      <div className="p-5 relative border-t border-[#3d3d3d]">
        {/* Basic info with vintage styling */}
        <h3 className="text-2xl font-['Bebas_Neue'] tracking-wide text-white mb-2">{story.title}</h3>

        <div className="flex items-center text-white mb-3">
          <Calendar className="w-4 h-4 mr-1 inline" />
          <span className="font-['Courier_New'] text-base">{story.timeframe || "1940-1945"}</span>
        </div>

        <p className="text-[#ffffff] text-base line-clamp-3 mb-5 font-normal">{story.description}</p>

        {/* Action button with worn, vintage look */}
        <motion.button 
          className="mt-2 px-4 py-2 bg-[#9b3a00] text-white font-medium flex items-center border border-white/20 relative overflow-hidden group"
          variants={buttonVariants}
          whileTap="tap"
          onClick={() => window.location.href = `#story/${story.id}`}
        >
          {/* Aged paper texture overlay */}
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

          {/* Light sweep effect on hover */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out"></div>

          <span className="text-base tracking-wide inline-flex items-center font-['Bebas_Neue'] relative z-10">
            Luister naar mijn verhaal
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}