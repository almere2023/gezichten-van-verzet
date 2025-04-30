import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { X, Clock, MapPin, Calendar, Headphones } from 'lucide-react';
import { Story } from '@shared/schema';
import { samuelEsmeijerBio } from '../data/samuel-esmeijer-bio';
import samuelFoto from '../assets/Samuel_Esmeijer(c)OGS.jpg';
import helenaFoto from '../assets/Helena_Kuipers-Rietberg(c)OGS.jpg';
import reinderFoto from '../assets/Reinder de Lange(c)OGS.jpg';
import fransFoto from '../assets/Frans_Duwaer(c)OGS.png';
import verzetshelderBanner from '../assets/Untitled design (2).png';

interface StoryModalProps {
  story: Story | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function StoryModal({ story, open, onOpenChange }: StoryModalProps) {
  const [bio, setBio] = useState<string>('');
  
  useEffect(() => {
    // For now only Samuel Esmeijer has content
    if (story && story.id === 1) {
      setBio(samuelEsmeijerBio);
    } else {
      setBio('');
    }
  }, [story]);
  
  if (!story) return null;
  
  // URL voor de Spotify embed (algemene serie show)
  const spotifyShowUrl = "https://open.spotify.com/embed/show/0RGLvtxwswF1CVQB4INtS3?utm_source=generator";
  // We gebruiken nu alleen de show URL ipv episodes
  const spotifyEpisodeUrl = spotifyShowUrl;
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 shadow-2xl border-none" aria-describedby="story-modal-description">
        <DialogDescription id="story-modal-description" className="sr-only">
          Verhaal details van {story.title}
        </DialogDescription>
        <button 
          onClick={() => onOpenChange(false)} 
          className="absolute top-4 right-4 z-20 bg-black/70 text-white rounded-full p-2 hover:bg-[#FF6B00] transition-all duration-300 transform hover:scale-110 shadow-lg"
        >
          <X size={18} />
        </button>
        
        {/* Background decorative circles */}
        <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] rounded-full bg-gradient-to-br from-[#FF6B00]/10 to-transparent blur-2xl pointer-events-none z-0"></div>
        <div className="absolute bottom-[-30px] left-[-30px] w-[120px] h-[120px] rounded-full bg-gradient-to-tr from-[#FF6B00]/5 to-transparent blur-2xl pointer-events-none z-0"></div>
        
        <div className="relative w-full h-auto overflow-hidden group transition-all">
          <img 
            src={
              story.id === 1 ? samuelFoto : 
              story.id === 2 ? reinderFoto :
              story.id === 3 ? helenaFoto :
              story.id === 4 ? fransFoto :
              verzetshelderBanner
            }
            alt={story.title}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            style={{aspectRatio: "16/9"}}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-6 text-white">
            <DialogTitle className="text-3xl sm:text-4xl font-['Bebas_Neue'] tracking-wide mb-2">
              {story.title}
            </DialogTitle>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                <Clock className="w-3 h-3 mr-1" />
                <span>{story.duration}</span>
              </div>
              
              <div className="flex items-center text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                <Calendar className="w-3 h-3 mr-1" />
                <span>{story.timeframe}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          {/* Spotify Embed Player */}
          <div className="mb-8">
            <h3 className="relative text-2xl font-['Bebas_Neue'] text-[#333] mb-4 inline-flex items-center">
              <span className="relative z-10">Luister de podcast</span>
              <div className="absolute left-0 bottom-0 w-full h-2 bg-[#FF6B00]/20 -z-10 translate-y-1"></div>
              <Headphones className="ml-2 text-[#FF6B00]" size={20} />
            </h3>
            
            <div className="bg-white shadow-xl border border-gray-100 rounded-lg overflow-hidden p-5 transition-all duration-300 hover:shadow-2xl hover:border-[#FF6B00]/20">
              <iframe 
                src={spotifyEpisodeUrl}
                width="100%" 
                height="152" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                title="Gezichten van Verzet Podcast"
                className="rounded-md w-full"
              ></iframe>
            </div>
          </div>
          
          {/* Story Content */}
          <div className="prose lg:prose-lg max-w-none">
            {bio ? (
              <>
                <h2 className="relative text-2xl font-['Bebas_Neue'] text-[#333] mb-6 inline-block">
                  <span className="relative z-10">Het verhaal van {story.title.split('–')[0].trim()}</span>
                  <div className="absolute left-0 bottom-0 w-[30%] h-2 bg-[#FF6B00]/20 -z-10 translate-y-1"></div>
                </h2>
                <div className="text-gray-700">
                  <p className="leading-relaxed">{story.description}</p>
                  <br/>
                  <hr className="my-6 border-gray-200 border-dashed"/>
                  <br/>
                  <h2 className="relative text-2xl font-['Bebas_Neue'] text-[#333] mb-6 inline-block">
                    <span className="relative z-10">Meer over {story.title.split('–')[0].trim()}</span>
                    <div className="absolute left-0 bottom-0 w-[30%] h-2 bg-[#FF6B00]/20 -z-10 translate-y-1"></div>
                  </h2>
                  <div>
                    {bio.split('\n\n').map((paragraph, index) => {
                      // Skip the first paragraph which is the title
                      if (index === 0) return null;
                      // Check if it's a header (starts with ##)
                      if (paragraph.startsWith('##')) {
                        const headerText = paragraph.replace(/^##\s+/, '');
                        return <h3 key={index} className="relative text-xl font-['Bebas_Neue'] text-[#333] mt-8 mb-4 inline-block">
                          <span className="relative z-10">{headerText}</span>
                          <div className="absolute left-0 bottom-0 w-[20%] h-1.5 bg-[#FF6B00]/15 -z-10 translate-y-1"></div>
                        </h3>;
                      }
                      return <p key={index} className="leading-relaxed mb-4">{paragraph}</p>;
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div>
                <h2 className="text-2xl font-['Bebas_Neue'] text-[#333] mb-4">Over {story.title.split(':')[0]}</h2>
                <p className="text-gray-700 leading-relaxed">{story.description}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}