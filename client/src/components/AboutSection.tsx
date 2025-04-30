import { Mail, Instagram, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AboutSection() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "E-mailadres vereist",
        description: "Vul je e-mailadres in om je aan te melden voor de nieuwsbrief.",
        variant: "destructive"
      });
      return;
    }
    
    // Here we would normally submit to an API
    toast({
      title: "Aanmelding gelukt!",
      description: "Je bent aangemeld voor onze nieuwsbrief."
    });
    
    setEmail('');
  };

  return (
    <section id="over" className="py-12 md:py-16 px-4 bg-[hsl(var(--memorial-grey-100))]">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Over dit project</h2>
            <p className="section-description">
              Gezichten van Verzet is een initiatief om de persoonlijke verhalen van het Nederlandse verzet tijdens de Tweede Wereldoorlog levend te houden en door te geven aan nieuwe generaties.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h3 className="font-serif text-xl font-bold mb-4 text-[hsl(var(--memorial-blue-900))]">
                  Het verhaal achter Gezichten van Verzet
                </h3>
                <div className="prose text-[hsl(var(--memorial-grey-800))]">
                  <p>
                    Deze interactieve podcastervaring is ontstaan uit een samenwerking tussen historici, podcastmakers en nabestaanden van verzetsstrijders. Samen willen we ervoor zorgen dat de persoonlijke verhalen van moed, opoffering en hoop niet verloren gaan.
                  </p>
                  <p>
                    Door middel van audio, archiefbeelden en interactieve elementen maken we de geschiedenis van het verzet tastbaar voor iedereen. Elke aflevering vertelt het verhaal van een individu of groep die in het verzet actief was.
                  </p>
                  <p>
                    We nodigen luisteraars uit om niet alleen te luisteren, maar ook te reflecteren op wat vrijheid betekent en hoe we die samen kunnen beschermen.
                  </p>
                </div>
                
                <div className="mt-6">
                  <h4 className="font-medium text-lg mb-3 text-[hsl(var(--memorial-blue-900))]">Samenwerkingspartners</h4>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-[hsl(var(--memorial-grey-100))] rounded px-3 py-2 text-sm">Nationaal Comité 4 en 5 mei</div>
                    <div className="bg-[hsl(var(--memorial-grey-100))] rounded px-3 py-2 text-sm">NIOD Instituut voor Oorlogs-, Holocaust- en Genocidestudies</div>
                    <div className="bg-[hsl(var(--memorial-grey-100))] rounded px-3 py-2 text-sm">Verzetsmuseum Amsterdam</div>
                    <div className="bg-[hsl(var(--memorial-grey-100))] rounded px-3 py-2 text-sm">Nationaal Archief</div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="bg-[hsl(var(--memorial-grey-100))] p-4 rounded-lg">
                  <h4 className="font-medium text-lg mb-3 text-[hsl(var(--memorial-blue-900))]">Contact</h4>
                  <p className="text-sm text-[hsl(var(--memorial-grey-700))] mb-4">
                    Heb je vragen, opmerkingen of wil je bijdragen aan dit project? Neem contact met ons op.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-[hsl(var(--memorial-blue-700))]" />
                      <a href="mailto:info@gezichtenvanverzet.nl" className="text-sm text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))]">
                        info@gezichtenvanverzet.nl
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Instagram className="w-4 h-4 mr-2 text-[hsl(var(--memorial-blue-700))]" />
                      <a href="#" className="text-sm text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))]">
                        @gezichtenvanverzet
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Twitter className="w-4 h-4 mr-2 text-[hsl(var(--memorial-blue-700))]" />
                      <a href="#" className="text-sm text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))]">
                        @gezichtenvanverzet
                      </a>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="font-medium text-base mb-2 text-[hsl(var(--memorial-blue-900))]">Nieuwsbrief</h4>
                    <p className="text-xs text-[hsl(var(--memorial-grey-700))] mb-3">
                      Blijf op de hoogte van nieuwe afleveringen en evenementen.
                    </p>
                    <form className="flex" onSubmit={handleSubscribe}>
                      <Input
                        type="email"
                        placeholder="E-mailadres"
                        className="flex-grow rounded-l-md border border-[hsl(var(--memorial-grey-300))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--memorial-blue-500))] text-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <Button
                        type="submit"
                        className="bg-[hsl(var(--memorial-blue-700))] text-white text-sm px-3 py-2 rounded-r-md hover:bg-[hsl(var(--memorial-blue-600))] transition-colors duration-200"
                      >
                        Aanmelden
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
