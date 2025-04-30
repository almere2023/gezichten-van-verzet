
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function QandA() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const qaItems = [
    {
      question: "Wat is Gezichten van Verzet?",
      answer: "Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen."
    },
    {
      question: "Waarom deze serie?",
      answer: "Toen we begonnen met Gezichten van Verzet, wilden we méér doen dan herdenken. We wilden de verhalen van deze vier mensen opnieuw voelbaar maken: niet als standbeeld of straatnaambord, maar als mens van vlees en bloed. De oorlog ligt tachtig jaar achter ons, en juist daarom is het belangrijk om de morele keuzes, de spanning en de risico's van toen opnieuw tot leven te brengen. Niet om te oordelen, maar om te begrijpen."
    },
    {
      question: "Wat is de journalistieke taak van 1Almere hierin?",
      answer: "Voor 1Almere is dat een journalistieke taak: lokale geschiedenis zichtbaar en hoorbaar maken. Maar het is ook een maatschappelijke opdracht. Want deze verhalen gaan over moed, over verlies, over verzet tegen een systeem dat mensen uitsloot, vervolgde en vermoordde."
    },
    {
      question: "Hoe zetten jullie AI in voor deze serie?",
      answer: "Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. In deze serie onderzochten we hoe je AI op een transparante, zorgvuldige manier kunt inzetten bij het reconstrueren van historische verhalen."
    },
    {
      question: "Hoe werd de AI-stem ontwikkeld?",
      answer: "De AI-stem vergde veel nabewerking: uitspraken van jaartallen, plaatsnamen, of Duitse woorden klopten vaak niet. De montage vergde precisie — ritme, pauzes, adem, stilte. De stem is na ongeveer 15 aanpassingen zo geworden hoe we hem wilden hebben."
    },
    {
      question: "Hoe werd het sounddesign gemaakt?",
      answer: "We vroegen ChatGPT ook om mee te denken over het sounddesign. Hierbij plaatsen we de tekst in scènes en vroegen aan de AI om suggesties voor muziek en geluidseffecten. Ook bij geluidseffecten hebben we opgelet dat ze historisch kloppen. In 1940 had de Nederlandse politie nog geen sirenes. Die hoor je bij ons dan ook niet."
    },
    {
      question: "Hoe zijn de scripts tot stand gekomen?",
      answer: "De scripts zijn volledig gebaseerd op het boek Gezichten van Verzetswijk Almere. In ChatGPT maakten we een prompt die een eerste versie van het script uitschreef, maar dit ging niet zonder slag of stoot. Soms waren feiten net niet juist, of werd een detail uit het boek verkeerd geïnterpreteerd."
    },
    {
      question: "Zijn familieleden betrokken bij de serie?",
      answer: "Voor deze serie zijn familieleden niet actief benaderd. De verhalen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere, dat ook zelf zorgvuldig is samengesteld. Omdat het gaat om mensen die een grote rol speelden in het collectieve geheugen van ons land, is ervoor gekozen om hun verhalen journalistiek te reconstrueren voor het brede publiek."
    }
  ];

  return (
    <section className="bg-[#121212] py-16 md:py-24 relative overflow-hidden text-[#e0d9c5]">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-12">
            <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-4 text-[#e0d9c5] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Achter de schermen van 'Gezichten van Verzet'
            </h2>
            <div className="w-24 h-1 bg-[#9b3a00] mb-3 mx-auto rounded-full" />
            <div className="text-sm font-['Courier_New'] text-[#e0d9c5]/70 uppercase tracking-wider">
              Een journalistiek productieverslag van 1Almere
            </div>
          </div>

          <div className="space-y-4">
            {qaItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-[#3d3d3d] bg-[#1a1a1a] overflow-hidden"
              >
                <button
                  onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-[#242424] transition-colors duration-300"
                >
                  <span className="font-['Bebas_Neue'] text-xl tracking-wide">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      openQuestion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openQuestion === index ? 'auto' : 0,
                    opacity: openQuestion === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 font-['Courier_New'] leading-relaxed">
                    {item.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-[#1a1a1a] p-8 border border-[#3d3d3d] relative">
            <div className="absolute -top-8 -right-8 w-16 h-16 rounded-full border-4 border-[#e0d9c5]/20 flex items-center justify-center rotate-12 opacity-50 bg-[#1a1a1a]">
              <span className="text-[#e0d9c5]/70 text-xs font-['Courier_New'] tracking-wider">COLOFON</span>
            </div>

            <h3 className="font-['Bebas_Neue'] text-2xl mb-4 text-[#e0d9c5] tracking-wide relative z-10 pl-4 border-l-4 border-[#9b3a00]">
              Colofon
            </h3>
            <p className="text-[#e0d9c5] text-base leading-relaxed mb-4 font-['Courier_New']">
              Gezichten van Verzet is een podcastserie van 1Almere. Het project is inhoudelijk ontwikkeld en geproduceerd 
              door Vincent Smit, die ook hoofdredacteur is van 1Almere. De teksten zijn geschreven op basis van het boek 
              Gezichten van Verzetswijk Almere, in samenspraak met de auteurs Marco Penninkhof en Richard Schuurman.
            </p>
            <p className="text-[#e0d9c5] font-medium">
              Meer informatie: <a href="https://www.1almere.nl" className="text-[#FF6B00] hover:text-[#e0d9c5] transition-colors" target="_blank" rel="noopener noreferrer">www.1almere.nl</a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
