import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { X, Clock, MapPin, Calendar } from 'lucide-react';
import { Story } from '@shared/schema';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import AudioPlayer from './AudioPlayer';
import { samuelEsmeijerBio } from '../data/samuel-esmeijer-bio';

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
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <button 
          onClick={() => onOpenChange(false)} 
          className="absolute top-4 right-4 z-20 bg-black/70 text-white rounded-full p-1 hover:bg-black transition-colors"
        >
          <X size={20} />
        </button>
        
        <div className="relative h-60 sm:h-80 overflow-hidden">
          <img 
            src={story.imageUrl}
            alt={story.title}
            className="w-full h-full object-cover"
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
                <MapPin className="w-3 h-3 mr-1" />
                <span>{story.location}</span>
              </div>
              
              <div className="flex items-center text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                <Calendar className="w-3 h-3 mr-1" />
                <span>{story.timeframe}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          {/* Audio Player */}
          {story.audioFile && (
            <div className="mb-8">
              <AudioPlayer 
                src={story.audioFile} 
                title={story.title} 
              />
            </div>
          )}
          
          {/* Story Content */}
          <div className="prose prose-lg max-w-none">
            {bio ? (
              <ReactMarkdown className="prose prose-headings:font-['Bebas_Neue'] prose-headings:text-[#333] prose-h2:text-2xl prose-h2:mt-6 prose-p:text-gray-700 prose-p:leading-relaxed">
                {bio}
              </ReactMarkdown>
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