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
        
        <div className="p-6 text-[#e0d9c5] relative">
          {/* Dynamic Background Pattern - animated subtle grid */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <motion.div 
              className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgb3BhY2l0eT0iMC4xIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]"
              animate={{ 
                backgroundPosition: ['0px 0px', '40px 40px'],
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 60,
                ease: "linear"
              }}
            />
          </div>

          {/* Nav tabs for modal content - new interactive navigation */}
          <div className="relative mb-8 border-b border-[#3d3d3d]">
            <motion.div 
              className="flex flex-wrap space-x-1"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <motion.button 
                whileHover={{ 
                  backgroundColor: "rgba(255, 107, 0, 0.2)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-3 font-['Bebas_Neue'] text-xl flex items-center group border-b-2 border-[#FF6B00]"
              >
                <Headphones className="mr-2 text-[#FF6B00] transition-transform group-hover:rotate-12" size={18} />
                <span className="relative text-white">
                  Podcast
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </span>
              </motion.button>
              
              <motion.button 
                whileHover={{ 
                  backgroundColor: "rgba(255, 107, 0, 0.2)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-3 font-['Bebas_Neue'] text-xl flex items-center group border-b-2 border-transparent"
              >
                <FileText className="mr-2 text-[#FF6B00] transition-transform group-hover:rotate-12" size={18} />
                <span className="relative text-white opacity-70 group-hover:opacity-100 transition-opacity">
                  Dilemma's
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </span>
              </motion.button>
              
              <motion.button 
                whileHover={{ 
                  backgroundColor: "rgba(255, 107, 0, 0.2)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-3 font-['Bebas_Neue'] text-xl flex items-center group border-b-2 border-transparent"
              >
                <BookOpen className="mr-2 text-[#FF6B00] transition-transform group-hover:rotate-12" size={18} />
                <span className="relative text-white opacity-70 group-hover:opacity-100 transition-opacity">
                  Meer Info
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </span>
              </motion.button>
            </motion.div>
          </div>
          
          {/* Spotify Embed Player - with enhanced styling and animations */}
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <motion.h3 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="relative text-2xl md:text-3xl font-['Bebas_Neue'] tracking-wide inline-flex items-center group"
              >
                <motion.span 
                  className="relative z-10 text-white"
                  animate={{ 
                    textShadow: ['0 0 0px rgba(255,107,0,0)', '0 0 10px rgba(255,107,0,0.5)', '0 0 0px rgba(255,107,0,0)'] 
                  }}
                  transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                >
                  Luister De Podcast
                </motion.span>
                <div className="absolute left-0 bottom-0 w-[30%] h-1.5 bg-[#9b3a00]/30 -z-10 translate-y-1 transition-all group-hover:w-full"></div>
                <div className="absolute left-0 bottom-0 w-full scale-x-0 h-1.5 bg-[#9b3a00]/50 -z-10 translate-y-1 group-hover:scale-x-100 transition-transform origin-left"></div>
                <Headphones className="ml-2 text-[#FF6B00]" size={24} />
              </motion.h3>
              
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="hidden sm:flex items-center space-x-2"
              >
                <span className="text-[#e0d9c5]/60 text-sm font-['Courier_New']">Gemaakt door 1Almere</span>
                <div className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse"></div>
              </motion.div>
            </div>
            
            <motion.div 
              className="relative bg-[#1a1a1a] border border-[#3d3d3d] rounded-sm overflow-hidden p-6 transition-all duration-300"
              whileHover={{ boxShadow: "0 0 30px rgba(155,58,0,0.2)" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {/* Animated wave decoration */}
              <div className="absolute top-0 left-0 right-0 h-1 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#1a1a1a] via-[#FF6B00] to-[#1a1a1a]"
                  animate={{ 
                    x: ['-100%', '100%'],
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3,
                    ease: "easeInOut"
                  }}
                />
              </div>
              
              {/* Decorative tech effect - vertical scanning line */}
              <motion.div 
                className="absolute top-12 bottom-12 w-[1px] bg-gradient-to-b from-transparent via-[#FF6B00]/70 to-transparent z-10 pointer-events-none"
                animate={{ 
                  left: ['0%', '100%', '0%'],
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 8,
                  times: [0, 0.5, 1],
                  ease: "easeInOut" 
                }}
              />

              <div className="relative">
                {/* Spotify player with enhanced frame */}
                <div className="rounded-sm overflow-hidden border border-[#3d3d3d]">
                  <div className="bg-[#121212] p-[1px] relative">
                    {/* Subtle scan lines effect */}
                    <div className="absolute inset-0 overflow-hidden opacity-10 mix-blend-overlay pointer-events-none">
                      <div 
                        className="w-full h-full" 
                        style={{
                          backgroundImage: 'repeating-linear-gradient(0deg, #fff, #fff 1px, transparent 1px, transparent 2px)',
                          backgroundSize: '100% 2px',
                        }}
                      ></div>
                    </div>
                    
                    {/* Enhanced iframe with glitch protection */}
                    <iframe 
                      src={spotifyEpisodeUrl}
                      width="100%" 
                      height="152" 
                      frameBorder="0" 
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                      loading="lazy"
                      title="Gezichten van Verzet Podcast"
                      className="rounded-none w-full z-10 relative"
                      style={{
                        colorScheme: 'dark',
                        border: 'none',
                        backgroundColor: '#121212',
                        display: 'block',
                      }}
                    ></iframe>
                  </div>
                </div>
                
                {/* Vintage radio-like controls - purely decorative */}
                <div className="mt-4 flex justify-between items-center">
                  <div className="flex space-x-2">
                    <motion.div 
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-3 h-3 rounded-full bg-[#FF6B00]"
                    />
                    <motion.div 
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-3 h-3 rounded-full bg-[#3d3d3d]"
                    />
                  </div>
                  
                  <a 
                    href={spotifyEpisodeUrl.replace('/embed/', '/').split('?')[0]}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-xs font-['Courier_New'] text-[#FF6B00] hover:text-[#e0d9c5] transition-colors duration-300 group"
                  >
                    <span>Luister op Spotify</span>
                    <X className="ml-1 w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive 'What would you do?' component - now enhanced */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="relative z-10"
          >
            {story.id === 1 && <WhatWouldYouDo heroId={1} />}
            {story.id === 2 && <WhatWouldYouDo heroId={2} />}
            {story.id === 3 && <WhatWouldYouDo heroId={3} />}
            {story.id === 4 && <WhatWouldYouDo heroId={4} />}
          </motion.div>
          
          {/* Story Content with even more Vintage Styling and animation */}
          <motion.div 
            className="prose lg:prose-lg max-w-none prose-headings:font-['Bebas_Neue'] prose-headings:tracking-wide prose-headings:text-[#e0d9c5] prose-p:text-[#e0d9c5] prose-p:font-normal mt-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            <div className="relative">
              {/* Enhanced torn paper effect */}
              <div className="absolute -top-6 left-0 right-0 h-6 overflow-hidden">
                <div className="w-full h-12 relative">
                  <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 40" className="absolute bottom-0 fill-[#242424] opacity-90">
                    <path d="M0,40 Q20,35 40,40 Q60,37 80,40 Q100,35 120,40 Q140,38 160,40 Q180,35 200,40 Q220,38 240,40 Q260,36 280,40 Q300,35 320,40 Q340,37 360,40 Q380,35 400,40 Q420,38 440,40 Q460,35 480,40 Q500,38 520,40 Q540,36 560,40 Q580,35 600,40 Q620,37 640,40 Q660,35 680,40 Q700,38 720,40 Q740,35 760,40 Q780,38 800,40 Q820,36 840,40 Q860,35 880,40 Q900,37 920,40 Q940,35 960,40 Q980,38 1000,40 L1000,0 L0,0 Z"></path>
                  </svg>
                </div>
              </div>
              
              <motion.div 
                className="bg-[#242424] border border-[#3d3d3d] p-6 md:p-8 rounded-sm relative overflow-hidden"
                whileHover={{ boxShadow: "0 0 30px rgba(155,58,0,0.15)" }}
              >
                {/* Enhanced paper texture */}
                <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                
                {/* Coffee stain effect - purely decorative */}
                <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-[#5c3520] opacity-[0.04] blur-lg"></div>
                
                {/* Enhanced story links - much more interactive */}
                <motion.div 
                  className="relative"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.3, duration: 0.6 }}
                >
                  {story.id === 1 && (
                    <div className="flex flex-col sm:flex-row items-start justify-between">
                      <div className="max-w-md mb-6 sm:mb-0">
                        <h4 className="text-2xl font-['Bebas_Neue'] tracking-wide text-[#e0d9c5] mb-3">
                          Lees het complete verhaal
                        </h4>
                        <p className="text-[#e0d9c5]/80 font-['Courier_New'] text-sm mb-4">
                          Ontdek de volledige geschiedenis van Samuel Esmeijer, inclusief zeldzame historische documenten en getuigenissen.
                        </p>
                      </div>
                      <motion.a 
                        href="https://4en5meialmere.nl/b5-c-samuel-esmeijerstraat/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative overflow-hidden group flex items-center bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 shadow-md"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 10px 25px -5px rgba(155,58,0,0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10">Bezoek de website van comité 4 en 5 mei Almere</span>
                        <motion.div 
                          className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-white to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                        <ExternalLink className="ml-2 relative z-10 transition-transform group-hover:translate-x-1" size={16} />
                      </motion.a>
                    </div>
                  )}
                  
                  {story.id === 2 && (
                    <div className="flex flex-col sm:flex-row items-start justify-between">
                      <div className="max-w-md mb-6 sm:mb-0">
                        <h4 className="text-2xl font-['Bebas_Neue'] tracking-wide text-[#e0d9c5] mb-3">
                          Lees het complete verhaal
                        </h4>
                        <p className="text-[#e0d9c5]/80 font-['Courier_New'] text-sm mb-4">
                          Ontdek de volledige geschiedenis van Bies de Lange, inclusief zeldzame historische documenten en getuigenissen.
                        </p>
                      </div>
                      <motion.a 
                        href="https://4en5meialmere.nl/b4-c-kapitein-de-langestraat/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative overflow-hidden group flex items-center bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 shadow-md"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 10px 25px -5px rgba(155,58,0,0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10">Bezoek de website van comité 4 en 5 mei Almere</span>
                        <motion.div 
                          className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-white to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                        <ExternalLink className="ml-2 relative z-10 transition-transform group-hover:translate-x-1" size={16} />
                      </motion.a>
                    </div>
                  )}
                  
                  {story.id === 3 && (
                    <div className="flex flex-col sm:flex-row items-start justify-between">
                      <div className="max-w-md mb-6 sm:mb-0">
                        <h4 className="text-2xl font-['Bebas_Neue'] tracking-wide text-[#e0d9c5] mb-3">
                          Lees het complete verhaal
                        </h4>
                        <p className="text-[#e0d9c5]/80 font-['Courier_New'] text-sm mb-4">
                          Ontdek de volledige geschiedenis van Helena Kuipers-Rietberg, inclusief zeldzame historische documenten en getuigenissen.
                        </p>
                      </div>
                      <motion.a 
                        href="https://4en5meialmere.nl/b3-b-helena-kuipers-rietbergstraat/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative overflow-hidden group flex items-center bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 shadow-md"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 10px 25px -5px rgba(155,58,0,0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10">Bezoek de website van comité 4 en 5 mei Almere</span>
                        <motion.div 
                          className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-white to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                        <ExternalLink className="ml-2 relative z-10 transition-transform group-hover:translate-x-1" size={16} />
                      </motion.a>
                    </div>
                  )}
                  
                  {story.id === 4 && (
                    <div className="flex flex-col sm:flex-row items-start justify-between">
                      <div className="max-w-md mb-6 sm:mb-0">
                        <h4 className="text-2xl font-['Bebas_Neue'] tracking-wide text-[#e0d9c5] mb-3">
                          Lees het complete verhaal
                        </h4>
                        <p className="text-[#e0d9c5]/80 font-['Courier_New'] text-sm mb-4">
                          Ontdek de volledige geschiedenis van Frans Duwaer, inclusief zeldzame historische documenten en getuigenissen.
                        </p>
                      </div>
                      <motion.a 
                        href="https://4en5meialmere.nl/b2-d-frans-duwaerstraat/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative overflow-hidden group flex items-center bg-[#FF6B00] hover:bg-[#9b3a00] text-white font-['Bebas_Neue'] tracking-wide px-6 py-3 rounded-sm transition-all duration-300 shadow-md"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 10px 25px -5px rgba(155,58,0,0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10">Bezoek de website van comité 4 en 5 mei Almere</span>
                        <motion.div 
                          className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-white to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                        <ExternalLink className="ml-2 relative z-10 transition-transform group-hover:translate-x-1" size={16} />
                      </motion.a>
                    </div>
                  )}
                </motion.div>
                
                {/* Enhanced stamped classification with animation */}
                <motion.div 
                  className="mt-12 flex justify-end"
                  initial={{ rotate: -5, opacity: 0.3 }}
                  animate={{ rotate: -5, opacity: 0.5 }}
                  whileHover={{ scale: 1.1, opacity: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative border-2 border-[#e0d9c5]/40 rounded-sm px-4 py-2">
                    {/* Stamp effect */}
                    <div className="absolute inset-0 bg-[#3d3d3d]/10 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#000]/30"></div>
                    
                    <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-sm font-bold relative">
                      OFFICIELE DOCUMENTEN
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Decorative film strip sprocket holes - top */}
              <div className="absolute -top-4 left-0 right-0 h-4 overflow-hidden pointer-events-none">
                <div className="flex justify-between px-12">
                  {[...Array(8)].map((_, i) => (
                    <div key={`hole-top-${i}`} className="w-3 h-6 bg-[#121212] rounded-b-none rounded-t-full"></div>
                  ))}
                </div>
              </div>
              
              {/* Decorative film strip sprocket holes - bottom */}
              <div className="absolute -bottom-4 left-0 right-0 h-4 overflow-hidden pointer-events-none">
                <div className="flex justify-between px-12">
                  {[...Array(8)].map((_, i) => (
                    <div key={`hole-bottom-${i}`} className="w-3 h-6 bg-[#121212] rounded-t-none rounded-b-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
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