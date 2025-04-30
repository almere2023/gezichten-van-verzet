import { useState } from 'react';
import { motion } from 'framer-motion';
import { Story } from '@shared/schema';
import StoryCard from './StoryCard';
import { ChevronDown } from 'lucide-react';

interface ResistanceStoriesProps {
  stories: Story[];
}

export default function ResistanceStories({ stories }: ResistanceStoriesProps) {
  const [showAll, setShowAll] = useState(false);
  
  // Display only first 3 stories unless "show all" is clicked
  const displayedStories = showAll ? stories : stories.slice(0, 3);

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
        
        {stories.length > 3 && (
          <div className="mt-8 text-center">
            <motion.button 
              className="inline-flex items-center bg-[hsl(var(--memorial-blue-900))] hover:bg-[hsl(var(--memorial-blue-800))] text-white px-6 py-3 rounded-md font-medium transition-colors duration-200"
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{showAll ? 'Minder verhalen tonen' : 'Meer verhalen ontdekken'}</span>
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
