
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import almereLogoImg from '../assets/1almere-logo.png';

export default function QandA() {
  const [isExpanded, setIsExpanded] = useState(false);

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

          <div className="border border-[#3d3d3d] bg-[#1a1a1a] overflow-hidden mb-8">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full p-6 text-left flex justify-between items-center hover:bg-[#242424] transition-colors duration-300"
            >
              <span className="font-['Bebas_Neue'] text-xl tracking-wide">Lees het volledige artikel</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
            <motion.div
              initial={false}
              animate={{
                height: isExpanded ? 'auto' : 0,
                opacity: isExpanded ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-6 pt-0 font-['Courier_New'] leading-relaxed space-y-4">
                <p>
                  Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen. In dit artikel blikken we terug op het maakproces: waarom we deze serie wilden maken, hoe we te werk gingen, en welke keuzes en dilemma's daarbij speelden.
                </p>
                
                <p>
                  Toen we begonnen met Gezichten van Verzet, wilden we méér doen dan herdenken. We wilden de verhalen van deze vier mensen opnieuw voelbaar maken: niet als standbeeld of straatnaambord. De oorlog ligt tachtig jaar achter ons, en juist daarom is het belangrijk om de morele keuzes, de spanning en de risico's van toen opnieuw tot leven te brengen. Niet om te oordelen, maar om te begrijpen.
                </p>
                
                <p>
                  Voor 1Almere is dat een journalistieke taak: lokale geschiedenis zichtbaar en hoorbaar maken. Maar het is ook een maatschappelijke opdracht. Want deze verhalen gaan over moed, over verlies, over verzet tegen een systeem dat mensen uitsloot, vervolgde en vermoordde.
                </p>
                
                <p>
                  We wilden die verhalen van toen vertellen met de middelen van nu. We wilden laten zien wat er vandaag de dag technisch mogelijk is. Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. In deze serie onderzochten we hoe je AI op een transparante, zorgvuldige manier kunt inzetten bij het reconstrueren van historische verhalen.
                </p>
                
                <p>
                  Maar dat riep ook een begrijpelijke vraag op: waarom heb je niet gewoon een stemacteur ingehuurd? En een redacteur het script laten schrijven? We hebben die optie serieus overwogen. Maar juist doordat we voor een experimentele aanpak met AI kozen, konden we veel sneller itereren: testen, herschrijven, schrappen, aanscherpen. Dat gaf ons vrijheid om vorm en inhoud gelijktijdig te ontwikkelen. Bovendien wilden we onderzoeken wat er vandaag de dag journalistiek mogelijk is met AI, zónder in te leveren op zorgvuldigheid en kwaliteit.
                </p>
                
                <p>
                  Daarnaast kozen we voor een verhalende vorm in de ik-vorm. Zo krijg je als luisteraar de indruk dat je naast iemand staat. De keuze voor een AI-stem was technisch én inhoudelijk: neutraal, ingetogen en betrouwbaar.
                </p>
                
                <p>
                  De AI-stem vergde veel nabewerking: uitspraken van jaartallen, plaatsnamen, of Duitse woorden klopten vaak niet. De montage vergde precisie — ritme, pauzes, adem, stilte. De stem is na ongeveer 15 aanpassingen zo geworden hoe we hem wilde hebben. Dat werkte goed — maar ook niet vanzelf. De beschikbare vrouwelijke AI-stemmen bleken op dat moment nog niet natuurlijk genoeg. Daarom spraken we ook het verhaal van Helena Kuipers-Rietberg in met dezelfde mannelijke stem als de andere verhalen.
                </p>
                
                <p>
                  We vroegen ChatGPT ook om mee te denken over het sounddesign. Hierbij plaatsen we de tekst scenes en vroegen aan de AI om suggesties voor muziek en geluidseffecten. Ook bij geluidseffecten hebben we opgelet dat ze historisch kloppen. In 1940 had de Nederlandse politie nog geen sirenes. Die hoor je bij ons dan ook niet. En een wapen als de AK-47 bestond toen nog niet — dus dat geluid hoor je ook niet terug. Het zijn misschien kleine dingen, maar ze maken het verschil.
                </p>
                
                <p>
                  De scripts zijn volledig gebaseerd op het boek Gezichten van Verzetswijk Almere. In ChatGPT maakten we een prompt die een eerste versie van het script uitschreef, maar dit ging niet zonder slag of stoot. Soms waren feiten net niet juist, of werd een detail uit het boek verkeerd geïnterpreteerd. Daardoor konden we er nooit blind op vertrouwen. Alles moest grondig worden gecontroleerd en journalistiek geverifieerd, voordat het zelfs maar in de buurt kwam van publicatie.
                </p>
                
                <p>
                  Voor deze serie zijn familieleden niet actief benaderd. De verhalen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere, dat ook zelf zorgvuldig is samengesteld. Omdat het gaat om mensen die een grote rol speelden in het collectieve geheugen van ons land, is ervoor gekozen om hun verhalen journalistiek te reconstrueren voor het brede publiek. Alles is gebaseerd op het onderzoek van de auteurs van het boek. 1Almere hoopt dat nabestaanden de serie als een respectvol eerbetoon ervaren.
                </p>
                
                <p>
                  Sommige afleveringen raken aan moeilijke onderwerpen: liquidaties, angst, foute keuzes. We wilden dat niet uit de weg gaan. Geen heldenverering, geen zwart-wit, maar juist de grijze zones van het verzet tonen. Juist dat maakt deze verhalen nog altijd relevant.
                </p>
                
                <p>
                  Wat we hopen dat je als luisteraar meeneemt? Misschien dit: dat vrijheid nooit vanzelf spreekt. En dat het mensenwerk is — met alles wat daarbij hoort. Twijfel, moed, verlies, overtuiging. Als deze serie daaraan bijdraagt, dan was het de moeite waard.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 bg-[#1a1a1a] p-8 border border-[#3d3d3d] relative">
            <div className="absolute -top-8 -right-8 w-16 h-16 rounded-full border-4 border-[#e0d9c5]/20 flex items-center justify-center rotate-12 opacity-50 bg-[#1a1a1a]">
              <span className="text-[#e0d9c5]/70 text-xs font-['Courier_New'] tracking-wider">COLOFON</span>
            </div>

            <h3 className="font-['Bebas_Neue'] text-2xl mb-4 text-[#e0d9c5] tracking-wide relative z-10 pl-4 border-l-4 border-[#9b3a00]">
              Colofon
            </h3>
            <p className="text-[#e0d9c5] text-base leading-relaxed mb-4 font-['Courier_New']">
              Gezichten van Verzet is een podcastserie van 1Almere. Het project is inhoudelijk ontwikkeld en geproduceerd door Vincent Smit, die ook hoofdredacteur is van 1Almere. De teksten zijn geschreven op basis van het boek Gezichten van Verzetswijk Almere, in samenspraak met de auteurs Marco Penninkhof en Richard Schuurman. AI-technologie is ingezet als hulpmiddel bij scripting en voice-over, maar elke aflevering is journalistiek gecontroleerd en met zorg samengesteld. Ook willen wij het Comité 4 en 5 Mei Almere bedanken. 1Almere en het comité hebben een samenwerkingsverband.
            </p>
            
            <div className="flex flex-col mt-6 space-y-4">
              <p className="text-[#e0d9c5] font-medium">
                Meer informatie: <a href="https://www.1almere.nl" className="text-[#FF6B00] hover:text-[#e0d9c5] transition-colors" target="_blank" rel="noopener noreferrer">www.1almere.nl</a>
              </p>
              
              <a href="https://4en5meialmere.nl/de-verzetswijk/" 
                 className="inline-flex items-center justify-center py-3 px-5 bg-[#FF6B00]/10 hover:bg-[#FF6B00]/20 border border-[#FF6B00]/30 text-[#e0d9c5] rounded-md transition-all duration-300 group max-w-full"
                 target="_blank" 
                 rel="noopener noreferrer">
                <span className="text-sm font-['Courier_New'] text-center">
                  en lees hier meer over het boek dat journalisten Marco Penninkhof en Richard Schuurman schreven over de verzetswijk
                </span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              
              <div className="flex items-center relative mt-4">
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
