import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Clock, MapPin, Calendar, Headphones, BookOpen, Award, FileText } from 'lucide-react';
import { Story } from '@shared/schema';
import { samuelEsmeijerBio } from '../data/samuel-esmeijer-bio';
import { reinderDeLangeBio } from '../data/reinder-de-lange-bio';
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
  const [activeTab, setActiveTab] = useState<'podcast' | 'dilemma' | 'info'>('podcast');
  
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
  
  // Gebruik de correcte episode ID uit de database
  if (story.id === 1) {
    // Samuel Esmeijer episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/5er0vfLKgvF5R1gNHgN3gL?utm_source=generator";
  } else if (story.id === 2) {
    // Reinder 'Bies' de Lange episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/6c3CAo3VBADkswX15ctrue?utm_source=generator";
  } else if (story.id === 3) {
    // Helena Kuipers episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/6aOHMQCT3DKY5OGNQLvjk0?utm_source=generator";
  } else if (story.id === 4) {
    // Frans Duwaer episode
    spotifyEpisodeUrl = "https://open.spotify.com/embed/episode/4eCkJoHpZ3vJh6x8mnsiaX?utm_source=generator";
  } else {
    // Fallback
    spotifyEpisodeUrl = `https://open.spotify.com/embed/episode/${story.spotifyEmbedId}?utm_source=generator`;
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
            <DialogTitle className="text-3xl sm:text-4xl font-['Bebas_Neue'] tracking-wide mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-white">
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
        
        <div className="p-6 text-white relative">
          {/* War-time paper background texture */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div 
              className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii40IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMiIvPjwvc3ZnPg==')]"
            />
          </div>

          {/* Worn paper effect with stains */}
          <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none">
            <div className="absolute top-[10%] left-[20%] w-32 h-32 rounded-full opacity-15 bg-[#5c3520] blur-xl"></div>
            <div className="absolute bottom-[15%] right-[15%] w-40 h-40 rounded-full opacity-15 bg-[#5c3520] blur-xl"></div>
          </div>

          {/* Old typewriter dented letters effect */}
          <div className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none">
            <div 
              className="w-full h-full" 
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, #000, #000 1px, transparent 1px, transparent 5px)',
                backgroundSize: '100% 5px',
              }}
            ></div>
          </div>

          {/* Nav tabs for modal content - with war-time styling */}
          <div className="relative mb-8">
            {/* Vintage ink stamp marking above tabs */}
            <div className="absolute -top-10 left-12 rotate-[-8deg] opacity-40 z-10">
              <div className="border-[1px] border-[#FF6B00]/70 px-2 py-[2px] rounded-sm">
                <div className="font-['Courier_New'] tracking-wider text-[10px] font-bold text-[#FF6B00]/80">
                  GEHEIME DOCUMENTEN
                </div>
              </div>
            </div>
            
            {/* Tab bar with authentic border styling */}
            <div className="border-b-2 border-[#3d3d3d] relative">
              {/* Side staples effect */}
              <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-16 flex flex-col justify-around">
                <div className="h-2 w-2 rounded-full bg-[#777] shadow-inner"></div>
                <div className="h-2 w-2 rounded-full bg-[#777] shadow-inner"></div>
              </div>
              
              <div className="flex flex-wrap">
                <button
                  onClick={() => setActiveTab('podcast')}
                  className={`relative px-5 py-2 font-['Courier_New'] text-base flex items-center group border-b-2 rounded-t-sm transition-colors ${
                    activeTab === 'podcast' 
                      ? 'border-[#FF6B00] font-bold bg-black/10' 
                      : 'border-transparent hover:bg-[#1a1a1a]/60'
                  }`}
                >
                  <Headphones 
                    className={`mr-2 ${activeTab === 'podcast' ? 'text-[#FF6B00]' : 'text-[#FF6B00]/70'}`} 
                    size={16} 
                  />
                  <span className={`relative ${activeTab === 'podcast' ? 'text-white' : 'text-white/70'}`}>
                    PODCAST
                  </span>
                </button>
                
                <button
                  onClick={() => setActiveTab('dilemma')}
                  className={`relative px-5 py-2 font-['Courier_New'] text-base flex items-center group border-b-2 rounded-t-sm transition-colors ${
                    activeTab === 'dilemma' 
                      ? 'border-[#FF6B00] font-bold bg-black/10' 
                      : 'border-transparent hover:bg-[#1a1a1a]/60'
                  }`}
                >
                  <FileText 
                    className={`mr-2 ${activeTab === 'dilemma' ? 'text-[#FF6B00]' : 'text-[#FF6B00]/70'}`} 
                    size={16} 
                  />
                  <span className={`relative ${activeTab === 'dilemma' ? 'text-white' : 'text-white/70'}`}>
                    WAT ZOU JIJ DOEN?
                  </span>
                </button>
                
                <button
                  onClick={() => setActiveTab('info')}
                  className={`relative px-5 py-2 font-['Courier_New'] text-base flex items-center group border-b-2 rounded-t-sm transition-colors ${
                    activeTab === 'info' 
                      ? 'border-[#FF6B00] font-bold bg-black/10' 
                      : 'border-transparent hover:bg-[#1a1a1a]/60'
                  }`}
                >
                  <BookOpen 
                    className={`mr-2 ${activeTab === 'info' ? 'text-[#FF6B00]' : 'text-[#FF6B00]/70'}`} 
                    size={16} 
                  />
                  <span className={`relative ${activeTab === 'info' ? 'text-white' : 'text-white/70'}`}>
                    MEER INFO
                  </span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Tab content container */}
          <div className="relative">
            {/* Podcast Tab Content */}
            {activeTab === 'podcast' && (
              <div className="mb-10 border border-[#3d3d3d] bg-[#1a1a1a] relative overflow-hidden">
                {/* Propaganda-style header banner */}
                <div className="bg-[#1f1f1f] border-b border-[#3d3d3d] py-2 px-4 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="p-1 bg-[#FF6B00]/20 rounded-sm mr-2">
                      <Headphones className="text-[#FF6B00]" size={16} />
                    </div>
                    <h3 className="font-['Courier_New'] text-base tracking-wider text-white font-bold">
                      FRONTLINIE UITZENDING
                    </h3>
                  </div>
                  
                  {/* Simulated frequency dial */}
                  <div className="hidden sm:flex items-center">
                    <div className="text-xs font-['Courier_New'] text-white/70 mr-2">FM 94.5</div>
                    <div className="w-12 h-4 bg-[#252525] rounded-sm border border-[#3d3d3d] overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full w-1 bg-[#FF6B00]" style={{ left: '60%' }}></div>
                    </div>
                  </div>
                </div>

                {/* War-time radio console */}
                <div className="p-6 relative">
                  {/* Diagonal classified overlay */}
                  <div className="absolute right-4 top-0 rotate-12 z-20 opacity-20">
                    <div className="border border-[#FF6B00] px-4 py-1 rounded-sm">
                      <div className="text-[#FF6B00] text-xs font-['Courier_New'] tracking-wider font-bold">
                        VERZETS UITZENDING
                      </div>
                    </div>
                  </div>
                  
                  {/* Faux vintage radio dials */}
                  <div className="flex mb-6 space-x-5 justify-center sm:justify-start">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-[#252525] rounded-full border border-[#3d3d3d] flex items-center justify-center shadow-inner">
                        <div className="w-4 h-4 bg-[#191919] border border-[#ff6b00]/30 rounded-full"></div>
                      </div>
                      <div className="text-xs text-white/60 mt-1 font-['Courier_New']">VOLUME</div>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-[#252525] rounded-full border border-[#3d3d3d] flex items-center justify-center shadow-inner">
                        <div className="w-2 h-8 bg-[#ff6b00] rounded-sm transform rotate-45"></div>
                      </div>
                      <div className="text-xs text-white/60 mt-1 font-['Courier_New']">KANAAL</div>
                    </div>
                  </div>
                  
                  {/* Improved Spotify embed with war-time frame */}
                  <div className="relative border-2 border-[#3d3d3d] bg-[#0c0c0c] rounded-sm overflow-hidden my-4">
                    {/* Vintage scan lines effect */}
                    <div className="absolute inset-0 mix-blend-overlay opacity-5 pointer-events-none">
                      <div 
                        className="w-full h-full" 
                        style={{
                          backgroundImage: 'repeating-linear-gradient(180deg, #fff, #fff 1px, transparent 1px, transparent 3px)',
                          backgroundSize: '100% 3px',
                        }}
                      ></div>
                    </div>
                    
                    {/* Frame corners */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3d3d3d]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#3d3d3d]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#3d3d3d]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3d3d3d]"></div>
                    
                    {/* Spotify player */}
                    <iframe 
                      src={spotifyEpisodeUrl}
                      width="100%" 
                      height="152" 
                      frameBorder="0" 
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                      loading="lazy"
                      title="Gezichten van Verzet Podcast"
                      className="z-10"
                      style={{
                        colorScheme: 'dark',
                        border: 'none',
                        backgroundColor: 'transparent',
                      }}
                    ></iframe>
                  </div>
                  
                  {/* Radio metadata panel */}
                  <div className="flex flex-wrap justify-between items-center mt-3 bg-[#141414] border border-[#3d3d3d] p-2 rounded-sm">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse mr-2"></div>
                      <span className="text-white/80 text-sm font-['Courier_New'] tracking-wide">ACTIEVE UITZENDING</span>
                    </div>
                    
                    <a 
                      href={spotifyEpisodeUrl.replace('/embed/', '/').split('?')[0]}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-['Courier_New'] text-[#FF6B00] hover:underline hover:text-white tracking-wide mt-2 sm:mt-0"
                    >
                      BELUISTER OP SPOTIFY →
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Dilemmas Tab Content */}
            {activeTab === 'dilemma' && (
              <div className="border border-[#3d3d3d] bg-[#1a1a1a] py-4 px-3 md:p-6 rounded-sm mb-6">
                <div className="mb-4 flex items-center">
                  <div className="p-1 bg-[#FF6B00]/20 rounded-sm mr-3">
                    <FileText className="text-[#FF6B00]" size={18} />
                  </div>
                  <h3 className="font-['Courier_New'] text-lg md:text-xl text-white font-bold tracking-wide">
                    WAT ZOU JIJ HEBBEN GEDAAN?
                  </h3>
                </div>
                
                <div className="p-2 border-l-2 border-[#FF6B00]/30">
                  <p className="text-white font-['Courier_New'] text-sm mb-4">
                    Stel jezelf in de positie van {story.title.split('–')[0].trim()} en denk na over de moeilijke keuzes in oorlogstijd.
                  </p>
                </div>
                
                <div className="mt-4">
                  {story.id === 1 && <WhatWouldYouDo heroId={1} />}
                  {story.id === 2 && <WhatWouldYouDo heroId={2} />}
                  {story.id === 3 && <WhatWouldYouDo heroId={3} />}
                  {story.id === 4 && <WhatWouldYouDo heroId={4} />}
                </div>
              </div>
            )}

            {/* Info Tab Content */}
            {activeTab === 'info' && (
              <div className="border border-[#3d3d3d] bg-[#1a1a1a] p-6 rounded-sm relative">
                <div className="mb-6 flex items-center">
                  <div className="p-1 bg-[#FF6B00]/20 rounded-sm mr-3">
                    <BookOpen className="text-[#FF6B00]" size={18} />
                  </div>
                  <h3 className="font-['Courier_New'] text-xl text-white font-bold tracking-wide">
                    MEER INFORMATIE
                  </h3>
                </div>
                
                <div className="mt-6 text-center">
                  <div className="max-w-lg mx-auto mb-6 text-white">
                    <p className="font-['Courier_New'] text-sm mb-4 text-left">
                      Wil je meer informatie over {story.title.split('–')[0].trim()}? 
                      Bezoek de officiële website van het Comité 4 en 5 mei Almere voor het volledige verhaal.
                    </p>
                  </div>
                  
                  <a 
                    href={story.id === 1 ? "https://4en5meialmere.nl/b5-c-samuel-esmeijerstraat/" :
                         story.id === 2 ? "https://4en5meialmere.nl/b4-c-kapitein-de-langestraat/" :
                         story.id === 3 ? "https://4en5meialmere.nl/b3-b-helena-kuipers-rietbergstraat/" :
                         story.id === 4 ? "https://4en5meialmere.nl/b2-d-frans-duwaerstraat/" : "#"}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-[#FF6B00] hover:bg-[#d65800] text-white font-['Courier_New'] tracking-wide px-6 py-3 rounded-sm transition-colors border border-[#FF6B00] hover:border-white"
                  >
                    <span className="flex items-center">
                      <BookOpen className="mr-2" size={18} />
                      Lees het volledige verhaal op 4en5meialmere.nl
                    </span>
                  </a>
                </div>

                {/* Diagonal stamp - official document style */}
                <div className="absolute bottom-6 right-6 rotate-12 opacity-20">
                  <div className="border-2 border-[#FF0000]/70 rounded-sm px-4 py-1">
                    <div className="text-[#FF0000]/90 text-center font-bold text-sm">
                      OFFICIEËL
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Decorative film strip effect */}
          <div className="relative mt-6">
            {/* Sprocket holes - top */}
            <div className="absolute -top-4 left-0 right-0 h-4 overflow-hidden pointer-events-none">
              <div className="flex justify-between px-12">
                {[...Array(8)].map((_, i) => (
                  <div key={`hole-top-${i}`} className="w-3 h-6 bg-[#121212] rounded-b-none rounded-t-full"></div>
                ))}
              </div>
            </div>
            
            {/* Sprocket holes - bottom */}
            <div className="absolute -bottom-4 left-0 right-0 h-4 overflow-hidden pointer-events-none">
              <div className="flex justify-between px-12">
                {[...Array(8)].map((_, i) => (
                  <div key={`hole-bottom-${i}`} className="w-3 h-6 bg-[#121212] rounded-t-none rounded-b-full"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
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