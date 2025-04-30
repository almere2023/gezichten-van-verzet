import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { PlusCircle, MinusCircle, ExternalLink, Radio, Podcast, Info } from 'lucide-react';

export default function AboutSection() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  // Toggle FAQ item
  const toggleQuestion = (index: number) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  // FAQ Data
  const faqItems = [
    {
      question: "Wat is Gezichten van Verzet?",
      answer: "Gezichten van Verzet is een interactieve podcastervaring die de persoonlijke verhalen van het Nederlandse verzet tijdens de Tweede Wereldoorlog tastbaar maakt. We combineren audio, visuele elementen en interactiviteit om de geschiedenis tot leven te brengen voor luisteraars van alle leeftijden."
    },
    {
      question: "Hoe zijn de verhalen van de vier verzetsstrijders verzameld?",
      answer: "De verhalen van Helena Kuipers-Rietberg, Reinder de Lange, Frans Duwaer en Samuel Esmeijer zijn verzameld door uitgebreid historisch onderzoek in archieven, interviews met nabestaanden, en raadpleging van historische documenten. We hebben samengewerkt met historici en experts om een zo accuraat mogelijk beeld te schetsen van hun levens en bijdragen aan het verzet."
    },
    {
      question: "Waar kan ik de podcasts beluisteren?",
      answer: "De podcastserie is beschikbaar op alle grote podcastplatforms zoals Spotify, Apple Podcasts en Google Podcasts. Op deze website kun je elke aflevering direct streamen en tegelijkertijd de interactieve elementen verkennen die het verhaal verrijken."
    },
    {
      question: "Wordt er nog nieuwe content toegevoegd aan het project?",
      answer: "Ja, we werken voortdurend aan nieuwe afleveringen die de verhalen van andere verzetsstrijders belichten. Daarnaast breiden we de interactieve elementen van de website uit om de luisterervaring verder te verdiepen."
    },
    {
      question: "Hoe kan dit materiaal in het onderwijs gebruikt worden?",
      answer: "We bieden speciaal ontwikkelde lesmaterialen aan voor docenten geschiedenis en burgerschapsvorming. Deze zijn te downloaden via onze website en bevatten discussievragen, opdrachten en verwijzingen naar interactieve elementen die aansluiten bij de kerndoelen voor het onderwijs."
    },
    {
      question: "Kan ik zelf bijdragen aan het project?",
      answer: "Absoluut! We zijn altijd op zoek naar persoonlijke verhalen, foto's of documenten die het verzet belichten. Ook staan we open voor samenwerkingen en ideeën om de geschiedenis van het verzet levend te houden. Je kunt een digitale herinnering toevoegen aan onze herinneringsmuur of een kaars opsteken ter nagedachtenis."
    }
  ];

  return (
    <section id="over" className="py-12 md:py-16 px-4 bg-gradient-to-b from-[hsl(var(--memorial-grey-100))] to-white">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Over dit project</h2>
            <p className="section-description">
              Gezichten van Verzet is een initiatief om de persoonlijke verhalen van het Nederlandse verzet tijdens de Tweede Wereldoorlog levend te houden en door te geven aan nieuwe generaties.
            </p>
          </motion.div>
          
          <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--memorial-blue-50))] rounded-bl-full opacity-50 z-0"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[hsl(var(--memorial-orange-50))] rounded-tr-full opacity-50 z-0"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[hsl(var(--memorial-orange-500))] p-2 rounded-lg shadow-md">
                  <Info className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[hsl(var(--memorial-blue-900))]">
                  Veelgestelde vragen
                </h3>
              </div>
              
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="border border-[hsl(var(--memorial-grey-200))] rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-200"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <motion.button
                      className="w-full p-4 flex justify-between items-center text-left"
                      onClick={() => toggleQuestion(index)}
                      whileHover={{ backgroundColor: 'hsla(var(--memorial-grey-50), 0.7)' }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center gap-3">
                        {activeQuestion === index ? (
                          <MinusCircle className="w-5 h-5 text-[hsl(var(--memorial-orange-500))] flex-shrink-0" />
                        ) : (
                          <PlusCircle className="w-5 h-5 text-[hsl(var(--memorial-blue-500))] flex-shrink-0" />
                        )}
                        <span className="font-medium text-[hsl(var(--memorial-blue-900))]">{item.question}</span>
                      </div>
                    </motion.button>
                    
                    <AnimatePresence>
                      {activeQuestion === index && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-0 text-[hsl(var(--memorial-grey-700))] border-t border-[hsl(var(--memorial-grey-200))]">
                            <p>{item.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-10 bg-[hsl(var(--memorial-blue-50))] p-5 rounded-lg flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center justify-center p-3 bg-[hsl(var(--memorial-blue-100))] rounded-full">
                  <div className="bg-[hsl(var(--memorial-blue-500))] p-2 rounded-full">
                    <Podcast className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-lg mb-1 text-[hsl(var(--memorial-blue-900))]">
                    Luister naar de podcastserie
                  </h4>
                  <p className="text-sm text-[hsl(var(--memorial-grey-700))]">
                    Gezichten van Verzet is nu beschikbaar op alle grote podcast platforms. Luister naar de verhalen van vier bijzondere verzetshelden.
                  </p>
                </div>
                
                <motion.a 
                  href="https://open.spotify.com/show/example"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[hsl(var(--memorial-blue-800))] text-white px-4 py-2 rounded-md font-medium whitespace-nowrap"
                  whileHover={{ scale: 1.05, backgroundColor: 'hsl(var(--memorial-blue-700))' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Naar Spotify</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
