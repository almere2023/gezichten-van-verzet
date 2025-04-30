import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Clock, MapPin, Calendar, Headphones } from 'lucide-react';
import { Story } from '@shared/schema';
import { samuelEsmeijerBio } from '../data/samuel-esmeijer-bio';
import { reinderDeLangeBio } from '../data/reinder-de-lange-bio';
import { helenaKuipersBio } from '../data/helena-kuipers-bio';
import { fransDuwaerBio } from '../data/frans-duwaer-bio';
import samuelFoto from '../assets/Samuel_Esmeijer(c)OGS.jpg';
import helenaFoto from '../assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderFoto from '../assets/Reinder de Lange(c)OGS.jpg';
import fransFoto from '../assets/Frans_Duwaer(c)OGS.png';
import verzetshelderBanner from '../assets/Untitled design (2).png';
import { motion, AnimatePresence } from 'framer-motion';
import WhatWouldYouDo from './WhatWouldYouDo';

interface StoryModalProps {
  story: Story | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function StoryModal({ story, open, onOpenChange }: StoryModalProps) {
  const [bio, setBio] = useState<string>('');
  
  useEffect(() => {
    // Laad de juiste biografie op basis van het verhaal ID
    if (story) {
      switch (story.id) {
        case 1:
          setBio(samuelEsmeijerBio);
          break;
        case 2:
          setBio(reinderDeLangeBio);
          break;
        case 3:
          setBio(helenaKuipersBio);
          break;
        case 4:
          setBio(fransDuwaerBio);
          break;
        default:
          setBio('');
      }
    } else {
      setBio('');
    }
  }, [story]);
  
  if (!story) return null;
  
  // URLs voor specifieke Spotify episodess
  let spotifyEpisodeUrl;
  
  // Gebruik de correcte episode ID voor elke verzetsheld
  if (story.id === 1) {
    // Samuel Esmeijer episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/5er0vfLKgvF5R1gNHgN3gL?utm_source=generator";
  } else if (story.id === 2) {
    // Reinder 'Bies' de Lange episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/6c3CAo3VBADkswX15ctrue?utm_source=generator";
  } else {
    // Voor alle andere verhalen gebruiken we voorlopig Samuel's episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/5er0vfLKgvF5R1gNHgN3gL?utm_source=generator";
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 shadow-2xl border border-[#3d3d3d] bg-[#1a1a1a]" aria-describedby="story-modal-description">
        <DialogDescription id="story-modal-description" className="sr-only">
          Verhaal details van {story.title}
        </DialogDescription>
        
        {/* Film grain effect for war-time atmosphere */}
        <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')] pointer-events-none z-50"></div>
        
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')] pointer-events-none z-50"></div>
        
        {/* Vintage film scratches and dust effect */}
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]  pointer-events-none z-50"></div>
  
        <button 
          onClick={() => onOpenChange(false)} 
          className="absolute top-4 right-4 z-50 bg-[#121212]/80 text-[#e0d9c5] rounded-sm p-2 hover:bg-[#9b3a00] transition-all duration-300 transform hover:scale-110 border border-[#e0d9c5]/20"
        >
          <X size={18} />
        </button>
        
        <div className="relative w-full h-auto overflow-hidden transition-all">
          <img 
            src={
              story.id === 1 ? samuelFoto : 
              story.id === 2 ? reinderFoto :
              story.id === 3 ? helenaFoto :
              story.id === 4 ? fransFoto :
              verzetshelderBanner
            }
            alt={story.title}
            className="w-full h-auto object-cover brightness-90 contrast-110 grayscale-[30%] sepia-[15%]"
            style={{aspectRatio: "16/9"}}
          />
          
          {/* Vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.7)_80%)] pointer-events-none"></div>
          
          {/* Dramatic gradient overlay - aangepast om fade-to-black probleem te voorkomen */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/50 to-transparent"></div>
          
          {/* Classified/top secret stamp */}
          <div className="absolute top-5 right-5 rotate-12 z-10 opacity-70">
            <div className="border-2 border-[#e0d9c5]/40 rounded-sm px-3 py-2">
              <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
                VERTROUWELIJK
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-6 text-[#e0d9c5]">
            <DialogTitle className="text-3xl sm:text-4xl font-['Bebas_Neue'] tracking-wide mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {story.title}
            </DialogTitle>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center text-sm bg-black/50 backdrop-blur-sm px-3 py-1 rounded-sm border border-[#e0d9c5]/20">
                <Clock className="w-3 h-3 mr-1" />
                <span className="font-['Courier_New']">{story.duration}</span>
              </div>
              
              <div className="flex items-center text-sm bg-black/50 backdrop-blur-sm px-3 py-1 rounded-sm border border-[#e0d9c5]/20">
                <Calendar className="w-3 h-3 mr-1" />
                <span className="font-['Courier_New']">{story.timeframe}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 text-[#e0d9c5]">
          {/* Spotify Embed Player */}
          <div className="mb-8">
            <h3 className="relative text-2xl font-['Bebas_Neue'] tracking-wide mb-4 inline-flex items-center group">
              <span className="relative z-10">Luister de podcast</span>
              <div className="absolute left-0 bottom-0 w-[30%] h-1.5 bg-[#9b3a00]/30 -z-10 translate-y-1 transition-all group-hover:w-full"></div>
              <div className="absolute left-0 bottom-0 w-full scale-x-0 h-1.5 bg-[#9b3a00]/50 -z-10 translate-y-1 group-hover:scale-x-100 transition-transform origin-left"></div>
              <Headphones className="ml-2 text-[#FF6B00]" size={20} />
            </h3>
            
            <div className="bg-[#1a1a1a] border border-[#3d3d3d] rounded-sm overflow-hidden p-5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(155,58,0,0.15)]">
              <div className="relative">
                {/* Decoratieve elementen voor de player */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1a1a1a] via-[#FF6B00]/30 to-[#1a1a1a]"></div>
                <div className="absolute -left-5 top-0 bottom-0 w-1 bg-gradient-to-b from-[#1a1a1a] via-[#FF6B00]/30 to-[#1a1a1a]"></div>
                
                {/* Donkere overlay om de witte randen te verbergen */}
                <div className="rounded-lg overflow-hidden">
                  {/* Extra buitenste wrapper voor de donkere rand */}
                  <div 
                    className="relative w-full bg-[#121212] p-[1px] overflow-hidden"
                    style={{
                      boxShadow: 'inset 0 0 0 1px #121212, 0 0 0 1px #121212',
                    }}
                  >
                    {/* Donkere overlay onder de iframe */}
                    <div className="absolute inset-0 bg-[#121212] z-0"></div>
                    
                    {/* Iframe met aangepaste styling */}
                    <iframe 
                      src={spotifyEpisodeUrl}
                      width="100%" 
                      height="180" 
                      frameBorder="0" 
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                      loading="lazy"
                      title="Gezichten van Verzet Podcast"
                      className="rounded-none w-full z-10 relative"
                      style={{
                        colorScheme: 'dark',
                        border: 'none',
                        backgroundColor: '#121212',
                        boxShadow: 'inset 0 0 0 3px #121212', // Extra schaduw binnen de iframe
                      }}
                    ></iframe>
                  </div>
                </div>
              </div>
              
              {/* URL backup link voor als iframe niet werkt */}
              <div className="mt-2 text-center">
                <a 
                  href={spotifyEpisodeUrl.replace('/embed/', '/').split('?')[0]}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-['Courier_New'] text-[#FF6B00] hover:text-[#e0d9c5] transition-colors duration-300"
                >
                  Luister direct op Spotify als de player niet laadt
                </a>
              </div>
            </div>
          </div>

          {/* Interactive 'What would you do?' component - voor Samuel Esmeijer en Bies de Lange */}
          {story.id === 1 && <WhatWouldYouDo heroId={1} />}
          {story.id === 2 && <WhatWouldYouDo heroId={2} />}
          
          {/* Story Content with Vintage Styling */}
          <div className="prose lg:prose-lg max-w-none prose-headings:font-['Bebas_Neue'] prose-headings:tracking-wide prose-headings:text-[#e0d9c5] prose-p:text-[#e0d9c5] prose-p:font-normal">
            {bio ? (
              <>
                <h2 className="relative text-2xl mb-6 inline-block">
                  <span className="relative z-10">Het verhaal van {story.title.split('–')[0].trim()}</span>
                  <div className="absolute left-0 bottom-0 w-[30%] h-1.5 bg-[#9b3a00]/30 -z-10 translate-y-1 transition-all"></div>
                </h2>
                
                {/* Torn paper edge */}
                <div className="relative">
                  <div className="absolute -top-4 left-0 right-0 h-4">
                    <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 20" className="fill-[#242424] opacity-90">
                      <path d="M0,0 Q50,10 100,5 Q150,0 200,10 Q250,20 300,5 Q350,0 400,10 Q450,15 500,5 Q550,0 600,10 Q650,15 700,5 Q750,0 800,10 Q850,15 900,5 Q950,0 1000,10 L1000,0 Z"></path>
                    </svg>
                  </div>
                  
                  <div className="bg-[#242424] border border-[#3d3d3d] p-6 rounded-sm relative overflow-hidden">
                    {/* Subtle paper texture */}
                    <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                    
                    <p className="leading-relaxed first-letter:text-4xl first-letter:font-bold first-letter:text-[#FF6B00] first-letter:mr-1 first-letter:float-left">{story.description}</p>
                    
                    <hr className="my-6 border-[#3d3d3d] border-dashed"/>
                    
                    <h2 className="relative text-2xl mb-6 inline-block">
                      <span className="relative z-10">Meer over {story.title.split('–')[0].trim()}</span>
                      <div className="absolute left-0 bottom-0 w-[30%] h-1.5 bg-[#9b3a00]/30 -z-10 translate-y-1 transition-all"></div>
                    </h2>
                    
                    {/* Faded type-written content */}
                    <div>
                      {bio.split('\n\n').map((paragraph, index) => {
                        // Skip the first paragraph which is the title
                        if (index === 0) return null;
                        // Check if it's a header (starts with ##)
                        if (paragraph.startsWith('##')) {
                          const headerText = paragraph.replace(/^##\s+/, '');
                          return <h3 key={index} className="relative text-xl tracking-wide mt-8 mb-4 inline-block">
                            <span className="relative z-10">{headerText}</span>
                            <div className="absolute left-0 bottom-0 w-[20%] h-1 bg-[#9b3a00]/20 -z-10 translate-y-1"></div>
                          </h3>;
                        }
                        
                        // For normal paragraphs, create a typewriter-like appearance
                        return (
                          <p key={index} className="leading-relaxed mb-4 font-['Courier_New'] text-[#e0d9c5] text-base">
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>
                    
                    {/* Links to external websites for all heroes */}
                    {story.id === 1 && (
                      <div className="mt-8 mb-6">
                        <a 
                          href="https://4en5meialmere.nl/b5-c-samuel-esmeijerstraat/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-block bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md"
                        >
                          Lees zijn hele verhaal op de website van het comité 4 en 5 mei Almere
                        </a>
                      </div>
                    )}
                    {story.id === 2 && (
                      <div className="mt-8 mb-6">
                        <a 
                          href="https://4en5meialmere.nl/b4-c-kapitein-de-langestraat/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-block bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md"
                        >
                          Lees zijn hele verhaal op de website van het comité 4 en 5 mei Almere
                        </a>
                      </div>
                    )}
                    {story.id === 3 && (
                      <div className="mt-8 mb-6">
                        <a 
                          href="https://4en5meialmere.nl/b3-b-helena-kuipers-rietbergstraat/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-block bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md"
                        >
                          Lees haar hele verhaal op de website van het comité 4 en 5 mei Almere
                        </a>
                      </div>
                    )}
                    {story.id === 4 && (
                      <div className="mt-8 mb-6">
                        <a 
                          href="https://4en5meialmere.nl/b2-d-frans-duwaerstraat/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-block bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 transform hover:scale-105 shadow-md"
                        >
                          Lees zijn hele verhaal op de website van het comité 4 en 5 mei Almere
                        </a>
                      </div>
                    )}
                    
                    {/* Stamped "officielle" classification */}
                    <div className="mt-12 flex justify-end opacity-50">
                      <div className="border-2 border-[#e0d9c5]/40 rounded-sm px-4 py-2 rotate-[-5deg]">
                        <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-sm font-bold">
                          OFFICIELE DOCUMENTEN
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <h2 className="text-2xl mb-4">Over {story.title.split(':')[0]}</h2>
                <div className="bg-[#242424] border border-[#3d3d3d] p-6 rounded-sm">
                  <p className="leading-relaxed font-['Courier_New'] text-[#e0d9c5] text-base">{story.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Film frame flicker effect verwijderd om fade-to-black probleem op te lossen */}
        
        {/* Film projection line effects */}
        <motion.div 
          className="absolute top-0 bottom-0 w-px bg-white/20 z-[60] pointer-events-none"
          style={{ left: '30%' }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ repeat: Infinity, duration: 8, times: [0, 0.02, 0.04] }}
        />
        <motion.div 
          className="absolute top-0 bottom-0 w-px bg-white/20 z-[60] pointer-events-none"
          style={{ left: '70%' }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ repeat: Infinity, duration: 12, times: [0, 0.02, 0.04] }}
        />
      </DialogContent>
    </Dialog>
  );
}