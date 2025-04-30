import { useState } from 'react';
import { motion } from 'framer-motion';
import { Story } from '@shared/schema';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import { ChevronDown } from 'lucide-react';
import samuelFoto from '@assets/Samuel_Esmeijer(c)OGS.jpg';
import helenaFoto from '@assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderFoto from '@assets/Reinder de Lange(c)OGS.jpg';
import fransFoto from '@assets/Frans_Duwaer(c)OGS.png';

interface ResistanceStoriesProps {
  stories: Story[];
}

export default function ResistanceStories({ stories }: ResistanceStoriesProps) {
  const [showAll, setShowAll] = useState(true);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  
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
    <section id="verhalen" className="py-16 md:py-24 px-4 bg-gradient-to-b from-[#f8f8f8] to-white relative">
      {/* Decorative elements for the section */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent opacity-30"></div>
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white w-12 h-12 rounded-full border-4 border-[#FF6B00]/30 z-10"></div>
      
      <div className="container mx-auto max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16 relative">
          {/* Propaganda style diagonal banner */}
          <div className="absolute top-0 right-0 transform rotate-45 translate-x-4 -translate-y-4 hidden md:block">
            <span className="propaganda-diagonal-banner">1940-1945</span>
          </div>
          
          {/* Propaganda-style headlines */}
          <motion.div
            className="mb-14 relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="propaganda-headline propaganda-headline--black mb-3 inline-block mr-3">
              KEN DE
            </h2>
            <h2 className="propaganda-headline propaganda-headline--large propaganda-headline--orange inline-block relative z-10">
              VERZETS
            </h2>
            <h2 className="propaganda-headline propaganda-headline--medium propaganda-headline--white mt-2 ml-16 inline-block">
              HELDEN
            </h2>
          </motion.div>
          
          <motion.p 
            className="text-[#555] text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Ontdek de persoonlijke verhalen van moed en verzet tijdens de bezetting. 
            Elk verhaal brengt een uniek perspectief op de gebeurtenissen tijdens de Tweede Wereldoorlog.
          </motion.p>
        </div>
        
        {/* Grid with enhanced styling */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {displayedStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div 
                onClick={() => {
                  setSelectedStory(story);
                  setModalOpen(true);
                }}
              >
                <StoryCard story={story} />
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Story Modal */}
        <StoryModal 
          story={selectedStory} 
          open={modalOpen} 
          onOpenChange={setModalOpen} 
        />
        
        {/* Bottom decorative element */}
        <div className="mt-20 text-center">
          <motion.div 
            className="inline-block h-1 w-20 bg-gradient-to-r from-[#FF6B00]/30 via-[#FF6B00] to-[#FF6B00]/30 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </section>
  );
}
