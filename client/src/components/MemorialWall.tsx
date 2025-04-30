import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Memorial, insertMemorialSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Heart, User, Edit3, MessageSquare, ChevronRight } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { nl } from 'date-fns/locale';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface MemorialWallProps {
  memorials: Memorial[];
}

export default function MemorialWall({ memorials }: MemorialWallProps) {
  const { toast } = useToast();
  const [activeMemorialIndex, setActiveMemorialIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messageRef = useRef<HTMLDivElement>(null);
  
  // Messages for the wall - filter out candle-only memorials
  const wallMessages = memorials.filter(m => m.message.trim().length > 0);
  
  // Form for adding a new memorial
  const form = useForm({
    resolver: zodResolver(insertMemorialSchema),
    defaultValues: {
      name: '',
      message: '',
      isCandle: false
    }
  });

  // Auto-rotate through messages
  useEffect(() => {
    if (wallMessages.length <= 1) return;
    
    const rotationInterval = setInterval(() => {
      if (!isTyping) {
        setActiveMemorialIndex(prev => (prev + 1) % wallMessages.length);
      }
    }, 8000); // Change message every 8 seconds
    
    return () => clearInterval(rotationInterval);
  }, [wallMessages.length, isTyping]);
  
  // Typing animation effect
  useEffect(() => {
    if (wallMessages.length === 0) return;
    
    const currentMessage = wallMessages[activeMemorialIndex].message;
    let typingTimeout: NodeJS.Timeout;
    
    const simulateTyping = () => {
      setIsTyping(true);
      
      // Clear previous typing animation completed
      typingTimeout = setTimeout(() => {
        setIsTyping(false);
      }, 4000); // Typing completes after 4 seconds
    };
    
    simulateTyping();
    
    return () => {
      clearTimeout(typingTimeout);
    };
  }, [activeMemorialIndex, wallMessages]);

  const addMemorialMutation = useMutation({
    mutationFn: (memorial: any) => {
      return apiRequest('POST', '/api/memorials', memorial);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/memorials'] });
      toast({
        title: "Bedankt voor je bijdrage",
        description: "Je bericht is geplaatst op de herinneringsmuur.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Er is een fout opgetreden",
        description: `Je bericht kon niet worden geplaatst: ${error.message}`,
        variant: "destructive",
      });
    }
  });

  function onSubmit(values: any) {
    console.log("Submitting memorial:", values);
    addMemorialMutation.mutate(values);
  }

  const formatDate = (date: Date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: nl });
  };

  return (
    <section id="herdenking" className="py-16 md:py-24 px-4 bg-[#212121] text-white relative overflow-hidden">
      {/* Texture overlay for stone wall effect */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjxjaXJjbGUgY3g9IjMzIiBjeT0iMzMiIHI9IjEiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PGNpcmNsZSBjeD0iNjYiIGN5PSI2NiIgcj0iMC41IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48Y2lyY2xlIGN4PSIxNyIgY3k9IjgzIiByPSIxIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDgiLz48Y2lyY2xlIGN4PSI4MyIgY3k9IjE3IiByPSIwLjgiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNyIvPjwvc3ZnPg==')] opacity-40 mix-blend-overlay pointer-events-none"></div>
      
      {/* Brick pattern overlay for wall effect */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwVjB6bTIwIDBoMjB2MjBIMFYwaDIwek0wIDIwaDIwdjIwSDB2LTIwem0yMCAwaDIwdjIwSDIwVjIweiIgZmlsbD0iIzMzMyIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')] opacity-20 mix-blend-multiply pointer-events-none"></div>
      
      {/* Ambient lighting effects */}
      <div className="absolute top-0 right-0 w-full h-40 bg-gradient-to-b from-[#FF6B00]/5 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-wide mb-4 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)]">
            Digitale Herinneringsmuur
          </h2>
          <div className="w-32 h-1 bg-[#FF6B00] mx-auto mb-6 rounded-full opacity-70"></div>
          <p className="text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
            Plaats je eigen herinnering op onze muur om de verzetshelden te eren. Jouw bericht wordt onderdeel van het digitale monument.
          </p>
        </div>
        
        {/* The Memorial Wall */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="w-full bg-[#1a1a1a] rounded-lg shadow-2xl overflow-hidden relative border border-[#333] group">
            {/* Wall texture */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCI+PHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjMWExYTFhIi8+PHJlY3Qgd2lkdGg9IjI1IiBoZWlnaHQ9IjI1IiBmaWxsPSIjMjIyIi8+PHJlY3QgeD0iMjUiIHk9IjI1IiB3aWR0aD0iMjUiIGhlaWdodD0iMjUiIGZpbGw9IiMyMjIiLz48L3N2Zz4=')] opacity-10 mix-blend-overlay"></div>
            <div className="bg-gradient-to-r from-[#111]/50 via-transparent to-[#111]/50 absolute inset-0 pointer-events-none"></div>
            
            {/* Wall lighting effect */}
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-b from-white/10 to-transparent"></div>
            
            {/* Spotlight effect */}
            <div className="absolute h-[400px] w-[400px] rounded-full bg-[#FF6B00]/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none opacity-50 group-hover:opacity-70 transition-opacity duration-1000"></div>
            
            <div className="py-16 px-8 md:py-20 md:px-14 relative min-h-[400px]">
              {/* Rotating memorials with typing effect */}
              <div className="relative mx-auto max-w-3xl min-h-[200px] flex items-center justify-center">
                {wallMessages.length > 0 ? (
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={activeMemorialIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="text-center relative"
                    >
                      {/* Memorial message */}
                      <div 
                        ref={messageRef}
                        className={`text-xl md:text-2xl font-['Source_Serif_Pro'] text-white relative mb-6 leading-relaxed typing-effect ${isTyping ? 'typing' : 'typed'}`}
                      >
                        "{wallMessages[activeMemorialIndex].message}"
                      </div>
                      
                      {/* Author and metadata */}
                      <div className="flex items-center justify-center mt-6">
                        <div className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-[#FF6B00]/80" />
                        </div>
                        <div className="ml-3 text-left">
                          <div className="font-medium text-white/90">
                            {wallMessages[activeMemorialIndex].name || 'Anoniem'}
                          </div>
                          <div className="text-xs text-white/60">
                            {formatDate(wallMessages[activeMemorialIndex].date)}
                          </div>
                        </div>
                      </div>
                      
                      {/* Navigation indicator */}
                      {wallMessages.length > 1 && (
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex space-x-2 mt-8">
                          {wallMessages.map((_, index) => (
                            <button
                              key={index}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                index === activeMemorialIndex ? 'bg-[#FF6B00]' : 'bg-white/30'
                              }`}
                              onClick={() => {
                                setActiveMemorialIndex(index);
                                setIsTyping(true);
                              }}
                              aria-label={`View memorial ${index + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="text-center text-white/60 italic">
                    Nog geen herinneringen geplaatst. Wees de eerste om een bericht achter te laten.
                  </div>
                )}
              </div>
              
              {/* Typing cursor effect */}
              <div className="absolute bottom-8 right-8 text-white/50 flex items-center text-sm">
                <Edit3 className="w-4 h-4 mr-2" />
                <span className={isTyping ? 'typing-cursor' : ''}>
                  {isTyping ? 'Schrijven...' : 'Geschreven'}
                </span>
              </div>
            </div>
            
            {/* Carved stone effect at bottom */}
            <div className="h-4 bg-[#181818] border-t border-[#333]/30 w-full"></div>
          </div>
        </div>
        
        {/* Form to add a new memorial */}
        <div className="max-w-3xl mx-auto bg-[#1a1a1a]/70 border border-[#333] rounded-lg p-8 shadow-lg backdrop-blur-sm">
          <h3 className="font-['Bebas_Neue'] text-2xl md:text-3xl text-white mb-6 flex items-center">
            <MessageSquare className="w-6 h-6 mr-3 text-[#FF6B00]" />
            <span>Plaats je herinnering</span>
          </h3>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/90">Naam</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Je naam (optioneel)" 
                          className="bg-[#252525] border-[#333] text-white placeholder:text-white/40 focus:border-[#FF6B00]/50 focus:ring-[#FF6B00]/20"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="hidden md:block"></div> {/* Spacer for grid alignment */}
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="text-white/90">Bericht</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Deel je gedachten of herinnering"
                          className="bg-[#252525] border-[#333] text-white placeholder:text-white/40 min-h-[120px] focus:border-[#FF6B00]/50 focus:ring-[#FF6B00]/20"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="pt-2">
                <Button 
                  type="submit" 
                  className="bg-[#FF6B00] hover:bg-[#FF6B00]/80 text-white rounded-md font-medium transition-colors duration-200 py-6 group flex items-center"
                  disabled={addMemorialMutation.isPending}
                >
                  {addMemorialMutation.isPending ? 'Bezig met plaatsen...' : 'Plaats herinnering op de muur'}
                  <ChevronRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
      
      {/* Custom CSS for typing effect */}
      <style jsx global>{`
        .typing-effect {
          position: relative;
          width: auto;
          display: inline-block;
        }
        
        .typing-effect.typing::after {
          content: '';
          position: absolute;
          right: -4px;
          bottom: 0;
          width: 100%;
          height: 100%;
          background-color: #1a1a1a;
          border-left: 2px solid #FF6B00;
          animation: typing 4s steps(40) forwards;
        }
        
        @keyframes typing {
          from { width: 100%; }
          to { width: 0; }
        }
        
        .typing-cursor {
          position: relative;
        }
        
        .typing-cursor::after {
          content: '';
          position: absolute;
          right: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 5px;
          height: 15px;
          background-color: #FF6B00;
          animation: blink 0.7s infinite;
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}