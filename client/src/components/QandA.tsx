
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import almereLogoImg from '../assets/1almere-logo.png';

export default function QandA() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const qaItems = [
    {
      question: "1. Wat is Gezichten van Verzet?",
      answer: "Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen. Toen we begonnen met Gezichten van Verzet, wilden we méér doen dan herdenken. We wilden de verhalen van deze vier mensen opnieuw voelbaar maken: niet als standbeeld of straatnaambord, maar als mens van vlees en bloed. De oorlog ligt tachtig jaar achter ons, en juist daarom is het belangrijk om de morele keuzes, de spanning en de risico's van toen opnieuw tot leven te brengen. Niet om te oordelen, maar om te begrijpen."
    },
    {
      question: "2. Waarom is er gekozen voor AI in plaats van traditionele aanpak?",
      answer: "We wilden die verhalen van toen vertellen met de middelen van nu. Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. Juist doordat we voor een experimentele aanpak met AI kozen, konden we veel sneller itereren: testen, herschrijven, schrappen, aanscherpen. Dat gaf ons vrijheid om vorm en inhoud gelijktijdig te ontwikkelen. Bovendien wilden we onderzoeken wat er vandaag de dag journalistiek mogelijk is met AI, zónder in te leveren op zorgvuldigheid en kwaliteit. AI was voor ons geen shortcut, maar een manier om technologie in dienst te stellen van het verhaal. Mits goed ingezet, opent het nieuwe creatieve ruimte voor makers zoals wij."
    },
    {
      question: "3. Is deze website ook met AI gemaakt?",
      answer: "Zeker. De volledige code van deze website is geschreven door AI, op basis van prompts die wij stap voor stap hebben ingevoerd. We wilden ontdekken hoe ver je kunt komen met AI als bouwpartner. Na veel experimenteren, bijsturen en finetunen — in totaal zo'n 8 uur werk — is deze site tot stand gekomen. Alles is gebouwd en gecodeerd in het platform Replit."
    },
    {
      question: "4. Hoe zijn de scripts en het sounddesign tot stand gekomen?",
      answer: "De scripts zijn volledig gebaseerd op het boek Gezichten van Verzetswijk Almere. In ChatGPT maakten we een prompt die een eerste versie van het script uitschreef, maar dit ging niet zonder slag of stoot. Soms waren feiten net niet juist, of werd een detail uit het boek verkeerd geïnterpreteerd. Alles moest grondig worden gecontroleerd en journalistiek geverifieerd. De auteurs van het boek, Marco Penninkhof en Richard Schuurman, controleerden inhoudelijk op feitelijke juistheid. Voor het sounddesign vroegen we ChatGPT om mee te denken. We plaatsten de tekst in scènes en vroegen suggesties voor muziek en geluidseffecten. Ook hier letten we op historische accuraatheid - zo had de Nederlandse politie in 1940 nog geen sirenes en bestonden bepaalde wapens nog niet. Het zijn misschien kleine dingen, maar ze maken het verschil."
    },
    {
      question: "5. Zijn de radiofragmenten en foto's op deze site wel origineel?",
      answer: "Ja. De foto's zijn met zorg opgespoord door de journalisten die aan het boek Gezichten van Verzet hebben gewerkt. De radiofragmenten zijn door 1Almere online teruggevonden. We hebben hierbij dus geen gebruik gemaakt van AI-gegenereerd beeld of geluid, maar gekozen voor echte bronnen die de verhalen ondersteunen."
    },
    {
      question: "6. Hoe gaan jullie om met de gevoelige aspecten van deze verhalen?",
      answer: "Sommige afleveringen raken aan moeilijke onderwerpen: liquidaties, angst, foute keuzes. We wilden dat niet uit de weg gaan. Geen heldenverering, geen zwart-wit, maar juist de grijze zones van het verzet tonen. Voor deze serie zijn familieleden niet actief benaderd. De verhalen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere. Omdat het gaat om mensen die een grote rol speelden in het collectieve geheugen van ons land, is ervoor gekozen om hun verhalen journalistiek te reconstrueren voor het brede publiek. 1Almere hoopt dat nabestaanden de serie als een respectvol eerbetoon ervaren. Wat we hopen dat je als luisteraar meeneemt? Dat vrijheid nooit vanzelf spreekt. En dat het mensenwerk is — met alles wat daarbij hoort. Twijfel, moed, verlies, overtuiging. Als deze serie daaraan bijdraagt, dan was het de moeite waard."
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
              Gezichten van Verzet. Een experimenteel journalistiek kunstproject van 1Almere. In deze laatste aflevering 
              nemen we je mee achter de schermen van Gezichten van Verzet. Hoe is deze serie tot stand gekomen? 
              Waarom hebben we gekozen voor een AI stem? En hoe zorg je ervoor dat je met respect omgaat 
              met verhalen van mensen die er niet meer zijn?
            </p>
            <p className="text-[#e0d9c5] text-base leading-relaxed mb-4 font-['Courier_New']">
              In onze stad Almere staan straatnamen die verwijzen naar mensen uit het verzet. 
              Mensen die hun leven riskeerden — en verloren — voor iets groters dan henzelf. 
              Maar wie ze waren, wat ze dachten, waar ze bang voor waren, wat ze hoopten… dat weten de meesten van ons niet.
            </p>
            <p className="text-[#e0d9c5] text-base leading-relaxed mb-4 font-['Courier_New']">
              Wij wilden hen een stem geven. En ja, daar kun je iets van vinden. Want ze zijn overleden. 
              Ze kunnen zich niet uitspreken. Wat wij hebben geprobeerd te doen met deze podcast is niet alleen 
              over hen praten, maar jou als luisteraar het gevoel geven alsof je naast ze staat.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-between mt-6">
              <p className="text-[#e0d9c5] font-medium mb-4 sm:mb-0">
                Meer informatie: <a href="https://www.1almere.nl" className="text-[#FF6B00] hover:text-[#e0d9c5] transition-colors" target="_blank" rel="noopener noreferrer">www.1almere.nl</a>
              </p>
              <div className="flex items-center relative">
                <div className="absolute inset-0 bg-[#9b3a00]/10 mix-blend-overlay rounded-md"></div>
                <div className="relative p-2 border border-[#FF6B00]/20 rounded-md bg-[#1a1a1a] shadow-[0_0_15px_rgba(255,107,0,0.1)]">
                  <img src={almereLogoImg} alt="1Almere logo" className="h-10 w-auto relative z-10" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
