import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Story } from '@shared/schema';
import StoryCard from './StoryCard';
import StoryModal from './StoryModal';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, SwipeIcon } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import samuelFoto from '@assets/Samuel_Esmeijer(c)OGS.jpg';
import helenaFoto from '@assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderFoto from '@assets/Reinder de Lange(c)OGS.jpg';
import fransFoto from '@assets/Frans_Duwaer(c)OGS.png';

interface ResistanceStoriesProps {
  stories: Story[];
}

export default function ResistanceStories({ stories }: ResistanceStoriesProps) {
  const isMobile = useIsMobile();
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  // Clone stories for infinite scroll effect
  const infiniteStories = [...stories, ...stories, ...stories]; // Triple the stories
  
  // Setup Embla carousel
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    dragFree: true
  });
  
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [showSwipeHint, setShowSwipeHint] = useState(true);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // Hide swipe hint after first interaction
  const hideSwipeHint = useCallback(() => {
    setShowSwipeHint(false);
  }, []);

  // Update button states
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('pointerDown', hideSwipeHint);
    
    // Automatically hide the swipe hint after 5 seconds
    const timer = setTimeout(() => {
      setShowSwipeHint(false);
    }, 5000);
    
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('pointerDown', hideSwipeHint);
      clearTimeout(timer);
    };
  }, [emblaApi, onSelect, hideSwipeHint]);

  // Framer motion variants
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
    <section id="resistance-stories" className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Base gradient background with sepia tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f0ebe0] via-[#e6dfd0] to-[#dfd5c3]"></div>
      
      {/* Enhanced film grain texture */}
      <div className="absolute inset-0 opacity-[0.25] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      
      {/* Aged paper texture */}
      <div className="absolute inset-0 opacity-[0.15] mix-blend-multiply bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
      
      {/* Historical warm gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B4513]/[0.08] via-transparent to-[#654321]/[0.05]"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#d4c5a3]/[0.1] via-transparent to-[#796e54]/[0.05]"></div>
      {/* Decorative elements for the section */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent opacity-30"></div>
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white w-12 h-12 rounded-full border-4 border-[#FF6B00]/30 z-10"></div>
      
      <div className="container mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="font-['Bebas_Neue'] text-4xl md:text-5xl lg:text-6xl mb-5 tracking-wide text-[#333] relative inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block">Verzetshelden</span>
            <motion.div 
              className="absolute -bottom-2 left-0 h-1 bg-[#FF6B00]" 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </motion.h2>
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
        
        {/* Mobile carousel view */}
        {isMobile ? (
          <div className="relative">
            {/* Swipe hint */}
            {showSwipeHint && (
              <motion.div 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-black/70 px-4 py-3 rounded-full text-white flex items-center gap-2 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 12l-8.5 8.5a2.12 2.12 0 1 1-3-3L12 8"></path>
                  <path d="M14 12l9 9"></path>
                  <path d="M9.41 2a2.12 2.12 0 0 1 3 3L4 13.41"></path>
                </svg>
                <span className="text-sm font-medium">Swipe voor meer verhalen</span>
              </motion.div>
            )}
            
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {infiniteStories.map((story, index) => (
                  <div 
                    key={`${story.id}-${index}`} 
                    className="flex-[0_0_90%] min-w-0 pl-4 first:pl-0 py-4"
                    onClick={() => {
                      setSelectedStory(story);
                      setModalOpen(true);
                    }}
                  >
                    <StoryCard story={story} />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation dots */}
            <div className="flex justify-center mt-4 gap-1">
              {stories.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === (emblaApi?.selectedScrollSnap() || 0) % stories.length 
                      ? 'bg-[#FF6B00]' 
                      : 'bg-gray-300'
                  }`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Ga naar verhaal ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop grid view */
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-fr"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stories.map((story, index) => (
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
        )}
        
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
