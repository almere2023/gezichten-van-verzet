import { useState } from 'react';
import { motion } from 'framer-motion';
import { Story } from '@shared/schema';
import StoryCard from './StoryCard';
import { ChevronDown } from 'lucide-react';

interface ResistanceStoriesProps {
  stories: Story[];
}

export default function ResistanceStories({ stories }: ResistanceStoriesProps) {
  const [showAll, setShowAll] = useState(true);
  
  // Display all stories by default
  const displayedStories = stories;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="verhalen" className="py-12 md:py-16 px-4 bg-[hsl(var(--memorial-grey-100))]">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="section-title">Verzetsverhalen</h2>
          <p className="section-description">
            Ontdek de persoonlijke verhalen van moed en verzet tijdens de bezetting. 
            Elk verhaal brengt een uniek perspectief op de gebeurtenissen tijdens de Tweede Wereldoorlog.
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {displayedStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </motion.div>
        
        {/* Toon alle verhalen standaard */}
      </div>
    </section>
  );
}
