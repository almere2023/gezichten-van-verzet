import { useState } from 'react';
import { motion } from 'framer-motion';
import { Story } from '@shared/schema';
import { Link } from 'wouter';
import { Calendar, ChevronRight, Play } from 'lucide-react';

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

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-200 hover:-translate-y-1"
      variants={cardVariants}
    >
      <div className="aspect-w-3 aspect-h-2 relative">
        <img 
          src={story.imageUrl} 
          alt={story.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-[hsl(var(--memorial-orange-500))] text-white text-xs px-2 py-1 rounded">
            {story.location}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-xl font-bold mb-2">{story.title}</h3>
        <p className="text-sm text-[hsl(var(--memorial-grey-700))] mb-4 line-clamp-3">
          {story.subtitle}
        </p>
        
        {/* Spotify player preview */}
        <Link href={`/verhaal/${story.id}`}>
          <div className="bg-[hsl(var(--memorial-grey-100))] rounded p-3 mb-4 flex items-center hover:bg-[hsl(var(--memorial-grey-200))] transition-colors duration-200 cursor-pointer">
            <div className="w-10 h-10 bg-[hsl(var(--memorial-blue-900))] rounded-full flex items-center justify-center mr-3 flex-shrink-0">
              <Play className="w-4 h-4 text-white" />
            </div>
            <div className="flex-grow">
              <div className="text-sm font-medium">{`Aflevering ${story.id}: ${story.title}`}</div>
              <div className="text-xs text-[hsl(var(--memorial-grey-500))]">{story.duration}</div>
            </div>
          </div>
        </Link>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center text-[hsl(var(--memorial-grey-500))] text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{story.timeframe}</span>
          </div>
          <Link href={`/verhaal/${story.id}`}>
            <span className="text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))] flex items-center text-sm font-medium cursor-pointer">
              <span>Meer lezen</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
