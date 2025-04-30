import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Memorial, insertMemorialSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Heart, User } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { nl } from 'date-fns/locale';
import Candle from './Candle';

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
  const [showAllCandles, setShowAllCandles] = useState(false);
  
  // Show only first 5 candles initially
  const displayedCandles = showAllCandles 
    ? memorials.filter(m => m.isCandle) 
    : memorials.filter(m => m.isCandle).slice(0, 5);

  // Form for adding a new memorial or candle
  const form = useForm({
    resolver: zodResolver(insertMemorialSchema),
    defaultValues: {
      name: '',
      message: '',
      isCandle: false
    }
  });

  const addMemorialMutation = useMutation({
    mutationFn: (memorial: any) => {
      return apiRequest('POST', '/api/memorials', memorial);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/memorials'] });
      toast({
        title: "Bedankt voor je bijdrage",
        description: form.getValues().isCandle 
          ? "Je kaars is geplaatst bij de herinneringsmuur." 
          : "Je bericht is geplaatst bij de herinneringsmuur.",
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

  function placeCandle() {
    form.setValue('isCandle', true);
    const values = form.getValues();
    console.log("Placing candle:", values);
    addMemorialMutation.mutate(values);
  }

  const formatDate = (date: Date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: nl });
  };

  return (
    <section id="herdenking" className="py-12 md:py-16 px-4 bg-[hsl(var(--memorial-blue-900))] text-white">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Digitale Herinneringsmuur</h2>
          <p className="text-[hsl(var(--memorial-grey-100))]">
            Plaats een digitale kaars of laat een bericht achter om de herinnering aan de verzetsstrijders levend te houden en je eigen gedachten te delen.
          </p>
        </div>
        
        <div className="bg-[hsl(var(--memorial-blue-800))] rounded-lg shadow-lg p-6 md:p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Plaats een herinnering</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Naam</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Je naam (optioneel)" 
                            className="bg-[hsl(var(--memorial-blue-700))] border-[hsl(var(--memorial-blue-600))] text-white placeholder:text-[hsl(var(--memorial-grey-400))]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Bericht</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Deel je gedachten of herinnering"
                            className="bg-[hsl(var(--memorial-blue-700))] border-[hsl(var(--memorial-blue-600))] text-white placeholder:text-[hsl(var(--memorial-grey-400))]"
                            rows={4}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div>
                    <Button 
                      type="submit" 
                      className="px-4 py-2 bg-[hsl(var(--memorial-orange-500))] hover:bg-[hsl(var(--memorial-orange-400))] rounded-md font-medium transition-colors duration-200"
                      disabled={addMemorialMutation.isPending}
                    >
                      {addMemorialMutation.isPending ? 'Bezig met plaatsen...' : 'Plaats bericht'}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="ml-3 px-4 py-2 bg-transparent border border-[hsl(var(--memorial-orange-500))] text-[hsl(var(--memorial-orange-500))] hover:bg-[hsl(var(--memorial-orange-500))] hover:text-white rounded-md font-medium transition-colors duration-200"
                      onClick={placeCandle}
                      disabled={addMemorialMutation.isPending}
                    >
                      Plaats kaars
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
            
            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Recente herinneringen</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                <AnimatePresence>
                  {memorials
                    .filter(m => !m.isCandle)
                    .slice(0, 3)
                    .map((memorial) => (
                      <motion.div 
                        key={memorial.id}
                        className="p-3 bg-[hsl(var(--memorial-blue-700))] rounded-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        layout
                      >
                        <div className="flex items-center mb-2">
                          <div className="mr-3">
                            <div className="w-8 h-8 rounded-full bg-[hsl(var(--memorial-grey-600))] flex items-center justify-center">
                              <User className="w-4 h-4 text-[hsl(var(--memorial-grey-300))]" />
                            </div>
                          </div>
                          <div>
                            <div className="font-medium">{memorial.name || 'Anoniem'}</div>
                            <div className="text-xs text-[hsl(var(--memorial-grey-300))]">
                              {formatDate(memorial.date)}
                            </div>
                          </div>
                          <div className="ml-auto">
                            <div className="w-6 h-6 text-[hsl(var(--memorial-orange-400))]">
                              <Heart className="w-5 h-5" />
                            </div>
                          </div>
                        </div>
                        <p className="text-sm">{memorial.message}</p>
                      </motion.div>
                    ))
                  }
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-10 text-center">
          <div className="flex flex-wrap justify-center gap-6">
            {displayedCandles.map((candle) => (
              <Candle 
                key={candle.id} 
                name={candle.name || 'Anoniem'} 
              />
            ))}
            
            {memorials.filter(m => m.isCandle).length > 5 && !showAllCandles && (
              <div 
                className="w-16 h-24 relative flex flex-col items-center cursor-pointer opacity-50"
                onClick={() => setShowAllCandles(true)}
              >
                <div className="w-12 h-16 bg-[hsl(var(--memorial-orange-400))] rounded-t-full flex justify-center">
                  <div className="w-2 h-4 bg-white mt-2 rounded-full relative"></div>
                </div>
                <div className="w-4 h-6 bg-[hsl(var(--memorial-grey-400))] -mt-1"></div>
                <div className="text-xs mt-2 text-[hsl(var(--memorial-grey-300))]">Meer kaarsen</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
