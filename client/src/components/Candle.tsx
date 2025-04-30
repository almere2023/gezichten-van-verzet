import { motion, Variants } from 'framer-motion';
import { useState } from 'react';

interface CandleProps {
  name: string;
}

export default function Candle({ name }: CandleProps) {
  const [isLit, setIsLit] = useState(true);
  
  // Create flame animation variants with proper TypeScript types
  const flameVariants: Variants = {
    lit: {
      scale: [1, 1.1, 0.9, 1.15, 0.95, 1],
      opacity: [0.7, 0.9, 0.8, 1, 0.9, 0.8],
      rotate: [0, 1, -1, 2, -1, 0],
      y: [0, -1, 0, -2, 0],
      transition: {
        repeat: Infinity,
        duration: 3,
        repeatType: "mirror",
        ease: "easeInOut"
      }
    },
    extinguished: {
      scale: 0,
      opacity: 0,
      y: 5,
      transition: { duration: 0.5 }
    }
  };

  // Create glow variants
  const glowVariants: Variants = {
    lit: {
      opacity: [0.4, 0.6, 0.5, 0.7, 0.5],
      scale: [1.8, 2.1, 1.9, 2.2, 1.8],
      transition: {
        repeat: Infinity,
        duration: 3,
        repeatType: "mirror"
      }
    },
    extinguished: {
      opacity: 0,
      scale: 0,
      transition: { duration: 0.3 }
    }
  };

  // Smoke animation when candle is blown out
  const smokeVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 0 
    },
    visible: { 
      opacity: [0, 0.3, 0.5, 0.2, 0],
      y: [-5, -20],
      x: [0, 2, 0, -2, 0],
      transition: { 
        duration: 2,
        ease: "easeOut"
      }
    }
  };

  const handleCandleClick = () => {
    setIsLit(!isLit);
  };

  return (
    <motion.div 
      className="w-16 h-28 relative flex flex-col items-center group cursor-pointer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleCandleClick}
      transition={{ duration: 0.3 }}
      title={isLit ? "Blaas de kaars uit" : "Steek de kaars aan"}
    >
      {/* Candle Light Reflection Effect */}
      {isLit && (
        <motion.div 
          className="absolute w-36 h-36 rounded-full bg-gradient-to-r from-[hsl(var(--memorial-orange-400))] to-transparent opacity-10 z-0"
          style={{ top: '-10px', filter: 'blur(8px)' }}
          animate={{ opacity: [0.1, 0.15, 0.1] }}
          transition={{ 
            repeat: Infinity, 
            duration: 3,
            repeatType: "mirror"
          }}
        />
      )}

      {/* Smoke effect when blown out */}
      {!isLit && (
        <motion.div
          className="absolute w-4 h-16 -top-16 left-1/2 transform -translate-x-1/2 z-20"
          initial="hidden"
          animate="visible"
          variants={smokeVariants}
        >
          <motion.div className="w-2 h-2 bg-gray-200 rounded-full blur-md opacity-30 absolute" />
          <motion.div className="w-2 h-2 bg-gray-300 rounded-full blur-md opacity-30 absolute top-3 left-1" />
          <motion.div className="w-2 h-2 bg-gray-100 rounded-full blur-md opacity-30 absolute top-6 -left-1" />
        </motion.div>
      )}
      
      {/* Candle body */}
      <div className="w-12 h-16 bg-gradient-to-t from-[hsl(var(--memorial-orange-500))] to-[hsl(var(--memorial-orange-300))] rounded-t-full flex justify-center relative z-10">
        {/* Candle Dripping Wax */}
        <div className="absolute -right-1 top-2 w-1.5 h-4 bg-[hsl(var(--memorial-orange-300))] rounded-b-lg transform rotate-6"></div>
        <div className="absolute -left-0.5 top-6 w-1.5 h-3 bg-[hsl(var(--memorial-orange-300))] rounded-b-lg transform -rotate-3"></div>
        
        {/* Candle Wick */}
        <div className="w-1.5 h-3.5 bg-[hsl(var(--memorial-grey-800))] mt-1 rounded-full relative">
          {/* Flame */}
          <motion.div 
            className="absolute w-4 h-6 bg-gradient-to-t from-[hsl(var(--memorial-orange-400))] via-[hsl(var(--memorial-orange-300))] to-yellow-100 rounded-full blur-[1px] -top-4 left-1/2 transform -translate-x-1/2 candle-flame origin-bottom"
            variants={flameVariants}
            animate={isLit ? "lit" : "extinguished"}
          />
          
          {/* Inner Flame */}
          <motion.div 
            className="absolute w-2 h-3.5 bg-white rounded-full blur-[1px] -top-3 left-1/2 transform -translate-x-1/2 opacity-70 origin-bottom"
            variants={flameVariants}
            animate={isLit ? "lit" : "extinguished"}
          />
          
          {/* Glow */}
          <motion.div 
            className="absolute w-6 h-6 bg-[hsl(var(--memorial-orange-300))] rounded-full blur-md -top-4 left-1/2 transform -translate-x-1/2 opacity-40 z-0"
            variants={glowVariants}
            animate={isLit ? "lit" : "extinguished"}
          />
        </div>
      </div>
      
      {/* Candle holder */}
      <div className="w-5 h-6 bg-gradient-to-t from-[hsl(var(--memorial-grey-500))] to-[hsl(var(--memorial-grey-400))] -mt-1 relative z-10 shadow-md"></div>
      <div className="w-8 h-1.5 bg-[hsl(var(--memorial-grey-500))] rounded-b-lg"></div>
      
      {/* Name */}
      <div className="text-xs mt-2 text-[hsl(var(--memorial-grey-300))] bg-[hsla(var(--memorial-grey-900),0.05)] px-2 py-0.5 rounded">{name}</div>
    </motion.div>
  );
}
